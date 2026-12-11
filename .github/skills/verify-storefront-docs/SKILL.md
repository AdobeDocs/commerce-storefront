---
name: verify-storefront-docs
description: >-
  Verify or review devsite storefront Markdown against live stable implementation,
  product documentation, release evidence, links, terminology, and renderer rules.
  Use when checking factual claims or writing guides, references, or release notes.
---

# Verify storefront documentation

This ports the source verification workflow to `src/pages/**/*.md` and devsite
checks. Read [writing](../writing/SKILL.md),
[Commerce conventions](../commerce-storefront-docs/SKILL.md), and
[markup](../markup/SKILL.md) for the editorial and renderer contract.

1. Scope the review to the requested pages or the union of branch and uncommitted
   changes, excluding deleted files. Use `migrate-all` until the S0 cutover, then
   `main`, not the source site's `release`, as the devsite comparison base.
   Preserve unrelated work.
2. Read the [source catalog](../release-notes/code-sources.json). For each claim,
   select the owning repo and a live stable ref. For release notes, use the target
   suite's exact tags and package pins. Do not infer stable behavior from an
   integration branch, stale clone, README, previous draft, or memory.
3. Fetch implementation for each named block/script path, npm package, API,
   prop, slot, event, GraphQL operation, and configuration selector. Verify the
   definition, call site, defaults, conditions, and expected result. Boilerplate
   integration is not a substitute for the drop-in's implementation.
4. Verify Admin UI paths, settings, licensing, and concepts against accessible
   product documentation. Use exact deep links. Resolve local documentation
   targets through `migration/manifest.json` and `src/pages/config.md`; use a
   verified published URL for topics that are not migrated.
5. Audit each sentence for overstated behavior and missing prerequisites. Check
   default drop-ins against current package declarations, blocks, and initializers
   before keeping add/install instructions. Distinguish scaffolded storefront
   files from Adobe's template and things that must not be edited.
6. Check tables, prose, examples, and diagrams for consistent terminology,
   licensing, package names, control flow, and event types. Behavioral analytics
   events are not the drop-in event bus. Verify conditional UI claims against
   their actual gates; comments alone are not proof.
7. Check titles, navigation, asset references, heading slugs, and inbound links
   after renames. Open linked topics to confirm they contain the promised detail.
   Do not copy Astro sidebar or redirect configuration; ask if the devsite's
   required redirect mechanism is unresolved.
8. For suites, apply [release-notes](../release-notes/SKILL.md): verify versions,
   dates, component ownership, compatibility, breaking behavior, and every new
   claim's PR/compare evidence. Keep corporate and private links out of published
   content while retaining review evidence.
9. Run `npm run check:authoring -- <changed-page.md>` and `npm run check:docs`.
   Review external-link warnings explicitly. Preview native block changes with
   `npm run preview` and run affected block tests. These are devsite checks, not
   `pnpm build`, `pnpm build:prod-fast`, or the old Starlight build message.
10. Report findings first, ordered by severity, with file and source references.
    Record each factual claim as verified, contradicted, or could not verify,
    naming the attempted source and missing evidence. Separate automated results
    from source verification. Unresolved required claims block completion;
    a passing Markdown check does not make an unverified claim true.
