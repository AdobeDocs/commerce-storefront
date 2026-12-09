---
name: markup
description: >-
  Format devsite Markdown pages, convert Starlight MDX, and check frontmatter,
  headings, links, tables, procedures, callouts, and native component markers.
---

# Devsite markup

This replaces the source site's Starlight-specific markup rules. Read the
nearest migrated page and [block contract](../../../BLOCK_DEVELOPMENT.md)
before choosing a component.

- Pages live in `src/pages/**/*.md`. Include `title` and `description` YAML
  frontmatter and one body H1. Start sections at H2; use sentence case and real
  headings. Site navigation in `src/pages/config.md` is configuration, not a page.
- Use ordinary Markdown links for both internal and external destinations.
  Internal links name relative `.md` files and real heading anchors. Resolve
  migrated targets with `migration/manifest.json`; use verified Experience
  League deep links for topics not yet migrated. Do not use the old site's
  root-relative routes or `.mdx` targets.
- Use Markdown tables, ordered lists for procedures, and language-tagged code
  fences. Replace `Link`, `Steps`, `TableWrapper`, and `Code` JSX with those
  constructs. Put a filename in prose above a sample, not in a Starlight prop.
- Replace `Aside` with the native `InlineAlert` marker and consecutive Markdown
  slot content. Do not wrap the content in HTML. This verified two-slot pattern
  consumes one heading and one paragraph:

```markdown
<InlineAlert slots="heading, text1" variant="info" />

### Note

Configure the storefront before publishing it.
```

- A native marker is a devsite authoring directive, not a JSX component. Slot
  names and node counts must match the existing contract. Blank lines do not
  create slots. Use `projectBlocks: blocks/project-blocks.js` only when a page
  actually uses a registered project block.
- Convert tabs to named subsections, link cards to link lists, and changelog
  filters and entries to component headings and dated Markdown entries. Do not
  import MDX components or copy Astro frontend configuration. Ask before adding
  a new renderer component; keep semantic content if an interactive equivalent
  is not available.
- Keep screenshot alt text meaningful and assets local with relative paths.
  Match generated heading slugs when changing links; update inbound links when
  renaming headings. Use `[//]: # "Maintainer note"` instead of JSX or HTML comments
  in published Markdown.
- Run `npm run check:authoring -- <changed-page.md>` and `npm run check:docs`.
  Preview native markers when changing their structure or slot content.