---
title: Commerce Orders List
description: Customers view past orders and track shipments through this block.
  Place it on order history pages.
---

# Commerce Orders List

Customers view past orders and track shipments through this block. Place it on order history pages.

## Configuration

Add this table to your document to configure the block:

| commerce-orders-list |       |
| -------------------- | ----- |
| minifiedView         | false |
| search               | true  |

### Property descriptions

**minifiedView**: Controls whether orders are displayed in minified or full view mode. Use `true` for space-constrained layouts like checkout flows. Default: `false`.

**search**: Shows the order search box in the full view of the order history page, so customers can find orders by order number, product name, or product SKU. Set to `false` to hide it. Default: `true`.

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
