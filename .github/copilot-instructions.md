# Adobe Commerce storefront documentation

This is the AdobeDocs/commerce-storefront devsite repository. Its PR base is
`migrate-all` until the S0 (COMDOX-2007) cutover, then `main`. Published pages are Markdown in `src/pages/`, not Starlight MDX.
Read [Contributing](CONTRIBUTING.md) and the nearest page before editing.

- Apply [writing](skills/writing/SKILL.md), [markup](skills/markup/SKILL.md),
  and [Commerce conventions](skills/commerce-storefront-docs/SKILL.md) on
  documentation edits. Verify factual claims with
  [verify-storefront-docs](skills/verify-storefront-docs/SKILL.md).
- Write for developers, including those new to Commerce storefronts. Explain
  unfamiliar Commerce concepts without expanding common developer abbreviations.
  Use clear, benefit-first prose and short labeled bullets where helpful.
- Use `.md` links to migrated pages and verified published URLs for unmigrated
  topics. `migration/manifest.json` maps the source URLs to devsite pages.
- Use [release-notes](skills/release-notes/SKILL.md) for suite drafts and
  [ticket-to-pr](skills/ticket-to-pr/SKILL.md) for Jira stories and group IDs.
- Run `npm run check:authoring -- <changed-page.md>` and `npm run check:docs`.
  Report source-verification gaps and external-link warnings separately from
  successful automated checks. Preview renderer-sensitive changes with
  `npm run preview` and run the affected block tests.
- Preserve unrelated work. Do not commit, push, open a PR, or change branches
  without authorization. Do not copy Astro builds, MDX imports, or the old
  repository's `release` branch and pnpm workflow into this repository.
