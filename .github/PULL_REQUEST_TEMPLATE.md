## Description

Describe the reader outcome, changes, and scope.

## Related Story

Link the Jira story or GitHub issue. For selected story groups, retain the exact IDs.

| Group ID | Acceptance criterion | Evidence and result |
| --- | --- | --- |
| | | |

List blocked and unselected groups separately. For an ungrouped story, use the
acceptance criteria without inventing IDs.

## Affected Pages

List changed devsite Markdown pages and navigation changes. Include a preview
URL or screenshots when the renderer or component structure changes.

## Source Verification

List verified source refs, PRs, package versions, and product-documentation deep
links supporting factual claims. Identify anything that could not be verified.
Keep internal Jira and private GitHub references out of published pages.

## Validation

- `npm run check:authoring -- <changed-page.md>`:
- `npm run check:docs`:
- Focused tests and preview, if applicable:
- External-link warnings and remaining limitations:

## Checklist

- [ ] I have signed the [Adobe Open Source CLA](https://opensource.adobe.com/cla.html).
- [ ] I have read [Contributing](CONTRIBUTING.md) and applied the devsite writing, markup, and Commerce rules.
- [ ] Published output is `.md`, with no Starlight imports or JSX components.
- [ ] Local links, anchors, assets, and applicable navigation entries are correct.
- [ ] Factual claims and release PR references are verified; older suites are unchanged.
- [ ] Requested group IDs and acceptance criteria have completion evidence.
- [ ] Required authoring, lint, link, and affected tests pass; warnings are disclosed.
