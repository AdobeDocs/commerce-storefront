---
name: writing
description: >-
  Apply prose, grammar, product naming, and developer-audience rules when writing,
  editing, proofreading, or polishing devsite Markdown documentation.
---

# Writing

Ported from the source storefront writing skill; formatting now follows the
[devsite markup skill](../markup/SKILL.md).

1. Read the requested page and preserve its verified meaning. Lead with the
   outcome or decision, then explain why it matters and what to do next.
2. Use active voice, concrete words, sentence-case headings, and one reader goal
   per topic. Prefer short labeled bullets for choices and takeaways; keep
   explanations that reduce uncertainty. Avoid unsupported promises and marketing
   qualifiers such as "seamless" or "powerful."
3. Keep related ideas connected. Describe a thing with the thing as the subject;
   give instructions as commands. Use "your storefront" to distinguish the
   reader's project from Adobe's template.
4. Keep AI, SDK, IDE, UI, API, HTML, CSS, HTTP, JSON, URL, PDP, and PLP abbreviated.
   Explain unfamiliar Commerce concepts when useful. Always write
   "Adobe Commerce as a Cloud Service" and "Adobe Commerce Optimizer," not their
   shortened product names. Neither is Adobe Commerce on Cloud.
5. Use straight apostrophes, consistent list punctuation, and "for example,"
   rather than Latin abbreviations. Use real headings, not bold paragraphs that
   imitate headings. Reserve bold for UI labels and concise labeled bullets.
6. Give each procedure step one action. Name the file for each code sample,
   include required imports, explain placeholders and non-obvious behavior, and
   show the expected result. Keep code fences language-tagged with two-space
   indentation. Preserve literal code identifiers and values.
7. Apply [Commerce conventions](../commerce-storefront-docs/SKILL.md) and
   [source verification](../verify-storefront-docs/SKILL.md). Run
   `npm run check:authoring -- <changed-page.md>` and `npm run check:docs` before
   reporting completion; source verification remains a separate requirement.