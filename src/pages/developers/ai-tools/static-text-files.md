---
title: LLM files
description: Use fallback llms.txt and topic files, regenerated at each publish,
  to give AI editors and coding agents current Adobe Commerce storefront
  documentation.
---

# LLM files

Static llms.txt files are regenerated on every new build of this site to give AI editors and coding agents current Adobe Commerce storefront documentation.

<InlineAlert slots="heading, text1" variant="info" />

### Already using the boilerplate with a capable agent?

If your AI editor or coding agent supports MCP servers and agent skills, use [Install the AI tools](https://experienceleague.adobe.com/en/tools/commerce-storefront/ai/#installation-steps) instead. That setup provides source-backed drop-in information, documentation routing, and storefront development conventions. Adding this page's `llms.txt` link is unnecessary.

## Available files

These plain-text files are generated from the published documentation each time the site is updated, so AI tools always have current content. Start with `llms.txt`, which indexes the available documentation. Topic files under `_llms-txt/` cover individual subject areas, letting your agent load only the documentation it needs instead of the entire site.

| File                                                                                               | Purpose                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`llms.txt`](https://experienceleague.adobe.com/en/tools/commerce-storefront/llms.txt)             | Index of all documentation files, with an overview and links to each one.                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| [`llms-full.txt`](https://experienceleague.adobe.com/en/tools/commerce-storefront/llms-full.txt)   | Complete documentation in a single file, concatenated in sidebar order.                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| [`llms-small.txt`](https://experienceleague.adobe.com/en/tools/commerce-storefront/llms-small.txt) | Complete documentation without the release changelog. Use this file when your AI tool has a limited context window.                                                                                                                                                                                                                                                                                                                                                                                          |
| `_llms-txt/*.txt`                                                                                  | Documentation for individual subject areas, such as [drop-ins reference](https://experienceleague.adobe.com/en/tools/commerce-storefront/_llms-txt/dropins-reference.txt), [how-tos](https://experienceleague.adobe.com/en/tools/commerce-storefront/_llms-txt/how-tos.txt), and [blocks](https://experienceleague.adobe.com/en/tools/commerce-storefront/_llms-txt/blocks-reference.txt). [`llms.txt`](https://experienceleague.adobe.com/en/tools/commerce-storefront/llms.txt) links to every topic file. |

<InlineAlert slots="heading, text1" variant="info" />

### Publish timing

These files update each time the site is published, so changes made after the most recent publish won't appear until the next one. Because the URLs in your `AGENTS.md` or `CLAUDE.md` remain the same, your AI editor or coding agent automatically fetches the latest published version each time it reads them.

## Prerequisites

Before adding context files, make sure you have the following:

- **An AI editor or coding agent** that supports project context files, documentation URLs, or pasted context, such as Cursor, Claude Code, or GitHub Copilot Chat.
- **A storefront project** based on the [Adobe Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce) or configured with Commerce blocks and drop-ins, and open in your AI editor or coding agent.
- **An `AGENTS.md`, `CLAUDE.md`, or equivalent context file** in the project root (for agent-based tools).

## Add context files

For agent-based tools, add the `llms.txt` URL to a project context file so your agent can fetch the documentation index when storefront documentation is needed. For other tools, paste one of these file URLs—or its contents—directly into the chat.

<Tab orientation="horizontal" slots="heading, content" repeat="3" variant="card-panels" />

### Cursor

> Add this section to your project's context instructions—for example, `AGENTS.md` in the project root or a rules file under `.cursor/rules/`:
>
> ```markdown wrap
> ## Adobe Commerce storefront documentation
>
> See https://experienceleague.adobe.com/en/tools/commerce-storefront/llms.txt for Adobe Commerce Storefront documentation.
> ```

### Claude Code

> Add this line to `CLAUDE.md` in your project root:
>
> ```markdown wrap
> See https://experienceleague.adobe.com/en/tools/commerce-storefront/llms.txt for Adobe Commerce storefront documentation.
> ```

### Other AI tools

> Tools that implement the [llms.txt specification](https://llmstxt.org/) automatically follow the index when you provide this URL:
>
> ```text
> https://experienceleague.adobe.com/en/tools/commerce-storefront/llms.txt
> ```
>
> If your AI tool doesn't support URL-based context, paste the contents of `llms-small.txt` or a relevant `_llms-txt/*.txt` topic file directly into the chat or system prompt.

## Example prompt

After adding the documentation context, verify the setup by asking a question the documentation answers, such as:

```text wrap
Using the Storefront documentation, how do I display a **Delivery estimate** message in the Product Details drop-in below the existing **Add to Cart** button?
```

A successful setup returns a response that references storefront topics, drop-in APIs, or documentation paths relevant to your project. Adapt the example to your project's drop-in names and UI labels, then verify the implementation against the live documentation.

## Keep context focused

- These files can be large. When possible, give your AI editor or coding agent a specific documentation URL instead so it can fetch the live page, including recent updates and diagrams that are not included in the static files. Use the static files only when your editor or coding agent can't fetch URLs.
- Paths and examples in this documentation follow the folder layout of the [Adobe Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce). Keep your storefront project open so suggested paths match your workspace. If your repository uses a different layout—for example, if you merged the boilerplate into an existing site—tell your agent.
- To focus a single conversation on one topic, paste the corresponding documentation page URL into the chat. Your context file remains available, and the URL narrows only the current conversation.
