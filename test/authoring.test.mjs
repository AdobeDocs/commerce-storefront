import { strict as assert } from 'node:assert';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { checkDocument } from '../scripts/check-authoring.mjs';
import { selectGroups } from '../.github/skills/ticket-to-pr/select-groups.mjs';

let root;
let draft;
before(async () => {
  root = await mkdtemp(join(tmpdir(), 'devsite-authoring-'));
  for (const args of [
    ['init', '--quiet'],
    ['remote', 'add', 'origin', 'https://github.com/AdobeDocs/commerce-storefront.git'],
  ]) {
    const result = spawnSync('git', args, { cwd: root, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
  }
  await mkdir(join(root, 'src/pages/releases'), { recursive: true });
  const template = await readFile(new URL('../.github/skills/release-notes/template.md', import.meta.url), 'utf8');
  draft = template.split('```markdown\n')[1].split('\n```')[0];
  const values = {
    MONTH: 'December', YEAR: '2026', DATE: '2026-12-08', COMPONENT: 'Fixture component',
    PREVIOUS_VERSION: '1.0.0', NEW_VERSION: '1.0.1', ENTRY_TITLE: 'Release-note layout test',
    INTRODUCTION: 'This test exercises the devsite release-note layout. It contains no product claims.',
    BREAKING_HEADING: 'No breaking changes', BREAKING_TEXT: 'This is a test fixture, not a shipped suite.',
    HIGHLIGHT_1_TITLE: 'Readable headings', HIGHLIGHT_2_TITLE: 'Native callouts', HIGHLIGHT_3_TITLE: 'Markdown tables',
    HIGHLIGHT_1_TEXT: 'The fixture tests narrative highlights.',
    HIGHLIGHT_2_TEXT: 'The fixture tests the native InlineAlert marker.',
    HIGHLIGHT_3_TEXT: 'The fixture tests the component table.',
    INFRASTRUCTURE: 'No infrastructure changes in this fixture.',
    DOCUMENT_AUTHORING: 'No document authoring changes in this fixture.',
    FIXES: 'No fixes in this fixture.', SDK_CHANGES: 'No SDK changes in this fixture.',
    IMPROVEMENTS: 'No user-facing changes in this fixture.', KNOWN_ISSUES: 'Not a product release.',
    ENTRY_BODY: 'Test evidence: [Highlights](#highlights).',
  };
  draft = draft.replace(/\{\{([A-Z_\d]+)\}\}/g, (_, key) => {
    assert.ok(key in values, `Unfilled template field: ${key}`);
    return values[key];
  });
  await writeFile(join(root, 'src/pages/releases/index.md'), draft);
});
after(async () => { if (root) await rm(root, { recursive: true, force: true }); });

test('release-note template produces valid devsite Markdown and heading links', async () => {
  assert.deepEqual(await checkDocument(root, 'src/pages/releases/index.md'), []);
});

test('release-note draft passes the real devsite lint and link commands', async () => {
  const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  await writeFile(join(root, 'package.json'), JSON.stringify({ scripts: {
    'lint:errorOnly': packageJson.scripts['lint:errorOnly'],
    'link:checkAllLinks': packageJson.scripts['link:checkAllLinks'],
  } }));
  for (const command of ['lint:errorOnly', 'link:checkAllLinks']) {
    const result = spawnSync('npm', ['run', command], { cwd: root, encoding: 'utf8', timeout: 120000 });
    assert.equal(result.status, 0, `${command}\n${result.error ?? ''}\n${result.stdout}\n${result.stderr}`);
    assert.match(result.stdout, /Files processed:\s+1/);
    assert.match(result.stdout, /Total issues:\s+0/);
  }
});

test('authoring check rejects broken links, anchors, and Starlight markup', async () => {
  const invalid = draft + '\n[Missing](missing.md)\n[Wrong anchor](#absent)\n<Aside type="note">MDX</Aside>\n';
  await writeFile(join(root, 'src/pages/releases/invalid.md'), invalid);
  const errors = await checkDocument(root, 'src/pages/releases/invalid.md');
  assert.ok(errors.some((error) => error.includes('missing or invalid local link')));
  assert.ok(errors.some((error) => error.includes('missing heading anchor')));
  assert.ok(errors.some((error) => error.includes('Starlight')));
});

test('authoring check validates YAML, H1, language tags, and MDX links', async () => {
  await writeFile(join(root, 'src/pages/releases/bad.md'), '---\ntitle: [\n---\n\n[Old](old.mdx)\n\n```\ncode\n```\n');
  const errors = await checkDocument(root, 'src/pages/releases/bad.md');
  for (const message of ['invalid YAML', 'missing description', 'exactly one H1', 'need a language', 'retarget MDX']) {
    assert.ok(errors.some((error) => error.includes(message)), message);
  }
});

test('reference links and duplicate heading slugs resolve', async () => {
  await writeFile(join(root, 'src/pages/releases/links.md'), '---\ntitle: Links\ndescription: Link test.\n---\n# Links\n## Details\n## Details\n[Second][target]\n\n[target]: #details-1\n');
  assert.deepEqual(await checkDocument(root, 'src/pages/releases/links.md'), []);
});

test('authoring check rejects MDX filenames and unfilled release placeholders', async () => {
  assert.match((await checkDocument(root, 'src/pages/releases/index.mdx'))[0], /not MDX/);
  await writeFile(join(root, 'src/pages/releases/placeholders.md'), draft + '\n{{UNFILLED}}\n\n[Pending](#)\n');
  const errors = await checkDocument(root, 'src/pages/releases/placeholders.md');
  assert.ok(errors.some((error) => error.includes('template placeholders')));
  assert.ok(errors.some((error) => error.includes('placeholder heading links')));
});

test('release source catalog preserves separate branch scans and exclusions', async () => {
  const catalog = JSON.parse(await readFile(new URL('../.github/skills/release-notes/code-sources.json', import.meta.url), 'utf8'));
  assert.equal(new Set(catalog.repos.map((repo) => repo.folder)).size, catalog.repos.length);
  const boilerplates = catalog.repos.filter((repo) => repo.type === 'boilerplate');
  assert.deepEqual(boilerplates.map((repo) => repo.branch), ['main', 'b2b']);
  assert.equal(boilerplates[0].orgRepo, boilerplates[1].orgRepo);
  assert.equal(catalog.repos.find((repo) => repo.folder === 'dropin-template').releaseNotesScan, false);
  assert.equal(catalog.repos.find((repo) => repo.type === 'sdk').orgRepo, 'adobe-commerce/StorefrontSDK');
});

const groups = [
  { id: 'G1', text: 'Authoring', dependsOn: [] },
  { id: 'G2', text: 'Release notes', dependsOn: ['G1'] },
  { id: 'G3', text: 'Independent', dependsOn: [] },
];

test('group selection preserves exact IDs and runs prerequisites first', () => {
  assert.deepEqual(selectGroups(groups, ['G2', 'G1']).map((group) => group.id), ['G1', 'G2']);
  assert.deepEqual(selectGroups(groups, ['G2'], ['G1']), [groups[1]]);
  assert.deepEqual(selectGroups(groups, ['G3']), [groups[2]]);
});

for (const [name, story, ids, message] of [
  ['unknown ID', groups, ['G4'], /Unknown group ID/],
  ['partial ID', groups, ['G'], /Unknown group ID/],
  ['duplicate selection', groups, ['G1', 'G1'], /Duplicate requested/],
  ['missing prerequisite', groups, ['G2'], /requires unselected group G1/],
  ['duplicate story IDs', [groups[0], groups[0]], ['G1'], /Duplicate story/],
  ['absent IDs', [], ['G1'], /must define groups/],
  ['empty selection', groups, [], /at least one/],
  ['unknown dependency', [{ id: 'G1', dependsOn: ['G9'] }], ['G1'], /Unknown dependency/],
  ['cycle', [{ id: 'G1', dependsOn: ['G2'] }, { id: 'G2', dependsOn: ['G1'] }], ['G1', 'G2'], /Cyclic/],
]) {
  test(`group selection rejects ${name}`, () => {
    assert.throws(() => selectGroups(story, ids), message);
  });
}