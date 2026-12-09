---
title: Commerce Addresses
description: Customers add, edit, and delete saved addresses through this block.
  Place it on account address management pages.
---

# Commerce Addresses

Customers add, edit, and delete saved addresses through this block. Place it on account address management pages.

## Configuration

Add this table to your document to configure the block:

| commerce-addresses |       |
| ------------------ | ----- |
| minifiedView       | false |

### Property descriptions

**minifiedView**: Controls whether addresses are displayed in minified or full view mode. Use `true` for space-constrained layouts like checkout flows. Default: `false`.

### Important notes

- Requires user authentication. Unauthenticated users are automatically redirected to the login page.

## Page metadata

Configure page-level metadata in the document authoring table below:

| metadata |                    |
| -------- | ------------------ |
| Title    | Addresses          |
| Template | Addresses, Columns |
| Robots   | noindex, nofollow  |

## Section metadata

Control the section styling, spacing, and layout that wraps your commerce block. All properties are optional:

| section-metadata |                     |
| ---------------- | ------------------- |
| Style            | *light (optional)*  |
| Padding          | *medium (optional)* |
| Margin           | *small (optional)*  |
| Column Width     | *30% (optional)*    |
| Gap              | *small (optional)*  |

<InlineAlert slots="heading, text1" variant="info" />

### Learn more

See the [Section Metadata guide](https://experienceleague.adobe.com/en/tools/commerce-storefront/merchants/blocks/section-metadata/) for all available values and the [Page Metadata guide](https://experienceleague.adobe.com/en/tools/commerce-storefront/merchants/blocks/page-metadata/) for SEO and caching options.
