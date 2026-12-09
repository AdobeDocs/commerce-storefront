---
title: Product List Page
description: Customers browse products, filter selections, and sort results
  through this block. Place it on category and search results pages.
---

# Product List Page

Customers browse products, filter selections, and sort results through this block. Place it on category and search results pages.

## Configuration

Add this table to your document to configure the block:

| product-list-page |                           |
| ----------------- | ------------------------- |
| urlPath           | */path/to/page (example)* |

### Property descriptions

#### urlPath

Specifies the category URL path as defined in your commerce catalog, distinct from the CMS page path. Use this to create category-specific product listing pages. For example, `/women/dresses` shows products from the dresses category. Set this when creating a dedicated category page. Leave empty for search result pages.

The [enrichment block](../../customization/enrichment.md) reads this configuration for category-based content enrichment.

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
