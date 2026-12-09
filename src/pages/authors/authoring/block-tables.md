---
title: Block table structure
description: Learn how Adobe Commerce block tables are structured in documents,
  including block names, key-value settings, and merged full-width rows.
---

# Block table structure

A block table in your document is how you add any Commerce block or Content block to a page. You create it in Document Authoring as a simple table: the block name goes in the first row, and settings go in the rows below it.

## Example: a block table in your document

This example uses the `commerce-cart` block and includes all three row types.

| commerce-cart                                                                                                                                                       |           |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| Enable Item Quantity Update                                                                                                                                         | true      |
| Hide Heading                                                                                                                                                        | false     |
| Checkout URL                                                                                                                                                        | /checkout |
| Optional: in some blocks, a merged full-width row is where the visible page content goes when it does not fit in a small value cell. Not every block uses this row. |           |

Read the table from top to bottom:

- The first row (full width, shaded) is the block name row. It contains a single `kebab-case` name such as `commerce-cart`. The storefront uses this name to find and load the right block.
- Rows with two cells are key-value settings: a setting name in the left column and its value in the right. Most settings are optional and fall back to safe defaults. Each block's [reference page](./blocks.md) lists the available keys and which are required.
- A row with one cell spanning the full width is a merged full-width row. Some blocks use it to hold page content that doesn't fit in a setting value. The italic row in the example shows this option.

<InlineAlert slots="heading, text1" variant="warning" />

### Where is my block?

If a block does not appear on the page when previewed, the most common cause is a block name that does not match the spelling on that block's [reference page](./blocks.md). If the block appears but looks wrong or empty, check the content rules on that block's [reference page](./blocks.md), or use [Personalization setup](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/show-targeted-content/) for `targeted-block`.

## Add a block to your document

Follow [Add a block to a page](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/add-block-to-page/) to create the table, configure its rows, and preview and publish the result.

For an end-to-end example that covers metadata, a commerce block, and section styling, work through [Create your first commerce page](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/create-commerce-page/).
