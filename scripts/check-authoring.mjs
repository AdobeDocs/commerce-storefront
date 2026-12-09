import { readFile, readdir, stat } from 'node:fs/promises';
import { dirname, extname, join, relative, resolve } from 'node:path';
import GithubSlugger from 'github-slugger';
import remarkFrontmatter from 'remark-frontmatter';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import { parse as parseYaml } from 'yaml';

const parser = unified().use(remarkParse).use(remarkFrontmatter);

function walk(node, visitor) {
  visitor(node);
  for (const child of node.children ?? []) walk(child, visitor);
}

function textOf(node) {
  return node.value ?? node.children?.map(textOf).join('') ?? '';
}

function anchors(tree) {
  const slugger = new GithubSlugger();
  const result = new Set();
  walk(tree, (node) => {
    if (node.type === 'heading') result.add(slugger.slug(textOf(node)));
  });
  return result;
}

export async function checkDocument(root, file) {
  const errors = [];
  const report = (message) => errors.push(`${file}: ${message}`);
  if (extname(file) !== '.md') return [`${file}: use devsite Markdown (.md), not MDX`];
  const content = await readFile(resolve(root, file), 'utf8');
  const tree = parser.parse(content);
  const normalizedFile = file.replaceAll('\\', '/');
  const isPage = normalizedFile.startsWith('src/pages/') && normalizedFile !== 'src/pages/config.md';
  const isSkill = file.replaceAll('\\', '/').startsWith('.github/skills/') && file.endsWith('/SKILL.md');
  let metadata;
  try {
    metadata = parseYaml(tree.children.find((node) => node.type === 'yaml')?.value ?? '');
  } catch (error) {
    report(`invalid YAML: ${error.message}`);
  }
  if (isPage || isSkill) {
    const required = isPage ? ['title', 'description'] : ['name', 'description'];
    for (const key of required) {
      if (typeof metadata?.[key] !== 'string' || !metadata[key].trim()) report(`missing ${key}`);
    }
    if (isSkill && metadata?.name !== dirname(file).split('/').at(-1)) report('skill name must match its folder');
  }

  const links = [];
  const definitions = new Map();
  let titleCount = 0;
  walk(tree, (node) => {
    if (node.type === 'definition') definitions.set(node.identifier, node.url);
    if (node.type === 'link' || node.type === 'image') links.push(node.url);
    if (node.type === 'heading' && node.depth === 1) titleCount += 1;
    if (!isPage) return;
    if (node.type === 'code' && !node.lang) report('code fences need a language');
    if (node.type === 'html' && /<\/?(?:Aside|Steps|Link|TableWrapper|Tabs|TabItem|Code|ChangelogEntry|ChangelogFilter)\b/.test(node.value)) {
      report('replace Starlight components with devsite Markdown or native block markers');
    }
    if (node.type === 'text' && (/^import\s.+\sfrom\s['"]/m.test(node.value) || node.value.includes('{/*'))) {
      report('remove MDX imports and JSX comments');
    }
    if (node.type === 'text' && /\{\{[A-Z][A-Z_\d]*\}\}/.test(node.value)) report('fill release template placeholders');
  });
  walk(tree, (node) => {
    if (node.type === 'linkReference' || node.type === 'imageReference') {
      const url = definitions.get(node.identifier);
      if (url) links.push(url);
      else report(`missing link definition: ${node.identifier}`);
    }
  });
  if (isPage && titleCount !== 1) report('pages need exactly one H1');

  for (const url of links) {
    if (/^[a-z][a-z\d+.-]*:/i.test(url) || url.startsWith('//')) {
      if (isPage && url.includes('jira.corp.adobe.com')) report('keep internal Jira URLs out of published pages');
      continue;
    }
    if (url === '#') {
      if (isPage) report('replace placeholder heading links');
      continue;
    }
    try {
      const parsed = new URL(url, 'https://local.invalid/');
      const pathPart = decodeURIComponent(url.split(/[?#]/, 1)[0]);
      if (isPage && pathPart.startsWith('/')) {
        report(`use a relative .md link or a verified published URL: ${url}`);
        continue;
      }
      if (pathPart.endsWith('.mdx')) report(`retarget MDX link: ${url}`);
      const target = pathPart ? resolve(root, dirname(file), pathPart) : resolve(root, file);
      const targetInfo = await stat(target);
      if (!targetInfo.isFile()) {
        report(`link does not name a file: ${url}`);
        continue;
      }
      if (parsed.hash && extname(target) === '.md') {
        const targetTree = target === resolve(root, file) ? tree : parser.parse(await readFile(target, 'utf8'));
        if (!anchors(targetTree).has(decodeURIComponent(parsed.hash.slice(1)))) report(`missing heading anchor: ${url}`);
      }
    } catch {
      report(`missing or invalid local link: ${url}`);
    }
  }
  return errors;
}

async function markdownFiles(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await markdownFiles(path));
    else if (entry.name.endsWith('.md')) files.push(path);
  }
  return files;
}

if (import.meta.main) {
  const root = process.cwd();
  const files = new Set([
    '.github/copilot-instructions.md',
    '.github/CONTRIBUTING.md',
    '.github/PULL_REQUEST_TEMPLATE.md',
    'README.md',
    ...await markdownFiles(join(root, '.github/skills')).then((paths) => paths.map((path) => relative(root, path))),
    ...process.argv.slice(2),
  ]);
  const errors = [];
  for (const file of files) {
    try {
      errors.push(...await checkDocument(root, file));
    } catch (error) {
      errors.push(`${file}: ${error.message}`);
    }
  }
  if (errors.length) {
    console.error(errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log(`Authoring checks passed (${files.size} files).`);
  }
}