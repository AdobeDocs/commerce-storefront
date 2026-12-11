---
name: release-notes
description: >-
  Draft or update Adobe Commerce storefront release notes and changelog in the
  devsite repo from verified consolidation PRs, package versions, tagged code
  compares, and feature PRs. Use for new release suites or release-note checks.
---

# Devsite release notes

Ported from the source storefront release-notes workflow. Output is ordinary
devsite Markdown, never Starlight MDX. Apply [writing](../writing/SKILL.md),
[markup](../markup/SKILL.md), and [verification](../verify-storefront-docs/SKILL.md).
Use the [template](template.md) for layout only, not as product evidence.

## Scope and inputs

- Work in AdobeDocs/commerce-storefront, with PR base `migrate-all` until the
  S0 (COMDOX-2007) cutover, then `main`. Default writes are
  `src/pages/releases/index.md` and `src/pages/releases/changelog.md` only. Ask
  before expanding scope to configuration, skills, package files, or other pages.
- Read the existing release pages. Preserve every previous suite and dated entry.
  If a page is empty or missing, obtain the previous suite's versions and the
  target suite's references from the user or verified source; do not invent them.
- Read [code-sources.json](code-sources.json). Scan every entry whose
  `releaseNotesScan` is not `false`, unless the user explicitly narrows scope.
  Treat B2C and B2B as separate branch comparisons even though they share a repo.
- Obtain target B2C/B2B consolidation PRs and exact base/head refs. Read package
  versions from the consolidation PR patch, not today's default branch. Resolve
  previous stable tags and the new version-line tags, including beta tags where
  appropriate. Omit beta suffixes in published versions, not in compare refs.
- Use the merged B2C consolidation PR date as the suite date; use the merged B2B
  date only if B2C is unmerged. If both are unmerged, stop and ask. Resolve all
  required comparisons before writing prose. Missing access, tags, or source
  evidence is a blocker, not a reason to fabricate a release.

## Collect evidence

1. Read actual code diffs for the supplied or derived compares. Inspect individual
   feature PRs from consolidation history, not just merge messages or PR titles.
2. Record a release ledger: component, previous/new versions, base/head refs,
   verified feature PRs, changed files, developer benefit, breaking behavior,
   and source URLs. Verify each cited PR exists and supports the claim.
3. Ignore CI-only, refactor-only, and internal-only work. Verify compatibility
   and SCP versions from the target suite's package pins and available release
   branches; never reuse a hardcoded SCP minor line or last suite's table cells.
4. Use Jira only to enrich a claim already supported by its code diff. Keep
   corporate Jira URLs out of published pages. Keep private PR evidence in the
   PR's verification ledger, not in public links or a public warning panel.
5. After a reset or clean-tree rerun, re-fetch evidence. Old drafts and chat memory
   are not sources of truth. Do not run the old site's demo-reset or build scripts.

## Draft the suite

- Lead the introduction, highlights, SDK/boilerplate bullets, and improvements
  cells with the developer or merchant benefit before technical detail.
- Include `### Breaking changes` immediately after the introduction. Use the
  native warning `InlineAlert` pattern from [markup](../markup/SKILL.md): bullets
  for real breaks, or one plain sentence under "No breaking changes" that names
  the prior suite. Do not omit the section or duplicate the callout.
- Under `### Highlights`, write exactly three to five `####` headings with
  two or three narrative sentences each. No label-only bullet highlights.
  Qualifying changes are new capabilities, shopper-visible changes, required
  implementer actions, or significant cross-component changes. Exclude routine
  fixes and version-only updates. Rank excess candidates by new capability,
  required action, shopper visibility, then cross-component impact; break ties
  by verified component coverage and ascending feature PR number. If fewer
  than three qualify, ask for an explicit scope exception rather than padding.
- Write the introduction after selecting highlights: first two sentences cover
  their benefits; the third covers a verified B2B major/minor change or SCP
  increment, otherwise the third highlight; the fourth links to the changelog.
- Group boilerplate changes under Infrastructure, Document authoring, and Fixes
  and improvements, plus B2B subsections when needed. Keep a one-sentence no-change
  stub for empty themes. Cite feature PRs, not only the consolidation PR. Distinguish
  B2C and B2B references and sort citations ascending within each subsection.
- For Drop-in SDK, use a lead sentence, New features, and Improvements and fixes.
  Keep a stub when one subsection is empty. If both are empty, use one no-change
  sentence and omit both subsections. Keep private PR evidence in the review ledger.
- Use a Markdown component/version/improvements table. Keep cells concise and
  identifier-focused instead of duplicating highlight paragraphs.
- Add a suite-dated changelog entry at the top of every applicable component
  section from the release ledger, including Quick Order and SCP when applicable.
  Each entry records date, title, and component in ordinary Markdown. Assign
  ownership by the actual changed component, not just the PR's repository.
- Record no-user-facing-change entries for version alignment or empty compares,
  with the verified PR or compare in the evidence ledger. Add a second sentence
  only for a major/minor bump, not an unchanged version or patch-only bump.
- Every highlight, change bullet, non-sentinel table row, and changelog change
  traces to a verified PR. Public references use Markdown PR links; private
  references stay in the PR ledger. Known issues come from verified sources or
  explicit user input. Do not infer "no known issues" from an empty code diff.

## Done checks

1. Compare the new content with the release ledger. Check versions, dates,
   taxonomy coverage, ownership, breaking changes, citations, and source access.
   Automated Markdown checks do not verify product facts.
2. Confirm older suites and entries are unchanged, placeholders are filled, and
   output contains no MDX imports, JSX entries/filters, or stale source-site paths.
3. Run `npm run check:authoring -- <changed-release-pages>` and
   `npm run check:docs`. The authoring test fills the template in an isolated
   temporary repo and requires zero issues from the real devsite lint and link
   commands. It is a layout smoke test, not a shipped release or source audit.
4. Review external-link warnings, preview renderer-sensitive changes with
   `npm run preview`, and record commands, source evidence, and remaining gaps
   using the [PR template](../../PULL_REQUEST_TEMPLATE.md). Do not claim completion
   with unresolved factual or acceptance-criteria blockers.
