# Contributing

Thanks for choosing to contribute!

The following are a set of guidelines to follow when contributing to this project.

## Code Of Conduct

This project adheres to the Adobe [code of conduct](../CODE_OF_CONDUCT.md). By participating,
you are expected to uphold this code. Please report unacceptable behavior to
[Grp-opensourceoffice@adobe.com](mailto:Grp-opensourceoffice@adobe.com).

## Have A Question?

Start by filing an issue. The existing committers on this project work to reach
consensus around project direction and issue solutions within issue threads
(when appropriate).

## Contributor License Agreement

All third-party contributions to this project must be accompanied by a signed contributor
license agreement. This gives Adobe permission to redistribute your contributions
as part of the project. [Sign our CLA](https://opensource.adobe.com/cla.html). You
only need to submit an Adobe CLA one time, so if you have submitted one previously,
you are good to go!

## Code Reviews

All submissions should come in the form of pull requests and need to be reviewed
by project committers. Read [GitHub's pull request documentation](https://help.github.com/articles/about-pull-requests/)
for more information on sending pull requests.

Lastly, please follow the [pull request template](PULL_REQUEST_TEMPLATE.md) when
submitting a pull request!

## Authoring Devsite Documentation

This repository publishes Markdown from `src/pages/` with Adobe's devsite
renderer. The PR base is `migrate-all` until the S0 (COMDOX-2007) cutover,
then `main`. The migration source uses Starlight MDX;
its imports, components, pnpm commands, and `release` branch workflow do not
apply here. See [the migration source](../README.md#migration-source).

### Writing and Formatting

- **Audience:** Write for developers, including those new to Commerce storefronts.
	Explain unfamiliar Commerce concepts, preserve common developer abbreviations,
	and lead with the result and its benefit. Keep guidance factual and reassuring
	without promising unsupported behavior.
- **Pages:** Use `.md` files with `title` and `description` frontmatter and one H1.
	Use sentence-case headings, ordered procedures, Markdown tables, and
	language-tagged code fences. Name files and explain placeholders in examples.
- **Links:** Use relative `.md` links for migrated pages, with actual heading
	anchors. Consult `migration/manifest.json`; use verified published deep links
	for unmigrated topics. Register new pages in `src/pages/config.md`.
- **Components:** Replace Starlight wrappers with Markdown. Native devsite
	markers consume consecutive Markdown nodes according to their slots; they are
	not JSX. Follow the [markup skill](skills/markup/SKILL.md) and the
	[project-block contract](../BLOCK_DEVELOPMENT.md) before changing a marker.
- **Facts:** Verify named APIs, props, events, paths, defaults, backend support,
	and licensing against live implementation or exact product documentation.
	Record missing evidence rather than guessing.

### Shared Agent Skills

These workspace skills are available to writers and agents in `.github/skills/`:

| Skill | Use |
| --- | --- |
| [writing](skills/writing/SKILL.md) | Prose, developer audience, and product naming |
| [markup](skills/markup/SKILL.md) | Devsite Markdown and native component contracts |
| [commerce-storefront-docs](skills/commerce-storefront-docs/SKILL.md) | Commerce terminology and topic structure |
| [release-notes](skills/release-notes/SKILL.md) | Evidence-backed release suites and Markdown changelog entries |
| [verify-storefront-docs](skills/verify-storefront-docs/SKILL.md) | Source, link, and renderer verification |
| [ticket-to-pr](skills/ticket-to-pr/SKILL.md) | Jira implementation, exact group IDs, and PR handoff |

For a grouped story, request `/ticket-to-pr <STORY-KEY> --groups <ID> [ID ...]`
with IDs actually defined in that story. The workflow checks prerequisites and
reports completion by ID; it does not invent IDs or silently expand the selection.

### Done Checks

Use the Node version in `package.json` and install dependencies with
`npm install --ignore-scripts`. Before requesting review, run:

```bash
npm run check:authoring -- src/pages/path/to/changed-page.md
npm run check:docs
```

Replace the example path with actual changed pages. `check:authoring` validates
shared skill metadata, local links and anchors, and supplied pages' frontmatter,
H1, code fences, and legacy MDX syntax. `check:docs` also runs the release-template
and group-selection tests plus the existing devsite lint and link commands.
The template smoke test uses an isolated temporary repo and requires zero lint
and link issues; it is not a product-release fact check.

PR CI runs these authoring tests on every PR to `migrate-all` or `main`, checks changed Markdown
pages, and runs devsite lint and link checks for page changes. External dead-link
results may be warnings rather than fatal errors; review and disclose them.
Factual acceptance criteria remain blocking even if automated checks pass.

For native component or layout changes, also run `npm run preview` and affected
block tests. Record source evidence, commands, results, warnings, and each
requested group's acceptance evidence in the PR. Preserve previous release suites
and unrelated work; obtain approval before committing or pushing.

## From Contributor To Committer

We love contributions from our community! If you'd like to go a step beyond contributor
and become a committer with full write access and a say in the project, you must
be invited to the project. The existing committers employ an internal nomination
process that must reach lazy consensus (silence is approval) before invitations
are issued. If you feel you are qualified and want to get more deeply involved,
feel free to reach out to existing committers to have a conversation about that.

## Security Issues

Security issues shouldn't be reported on this issue tracker. Instead, [file an issue to our security experts](https://helpx.adobe.com/security/alertus.html).
