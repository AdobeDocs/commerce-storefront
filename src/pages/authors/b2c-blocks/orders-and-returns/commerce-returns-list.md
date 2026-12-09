---
title: Commerce Returns List
description: Customers view return requests and track return status through this
  block. Place it on return history pages.
---

# Commerce Returns List

Customers view return requests and track return status through this block. Place it on return history pages.

## Configuration

Add this table to your document to configure the block:

| commerce-returns-list |       |
| --------------------- | ----- |
| minifiedView          | false |

### Property descriptions

**minifiedView**: Controls whether returns are displayed in minified or full view mode. Use `true` for space-constrained layouts like checkout flows. Default: `false`.

### Important notes

- Requires user authentication. Unauthenticated users are automatically redirected to the login page.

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
