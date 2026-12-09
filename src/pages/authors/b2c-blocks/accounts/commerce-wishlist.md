---
title: Commerce Wishlist
description: Customers save products for later and move items to cart through
  this block. Place it on wishlist pages.
---

# Commerce Wishlist

Customers save products for later and move items to cart through this block. Place it on wishlist pages.

## Configuration

Add this table to your document to configure the block:

| commerce-wishlist |                           |
| ----------------- | ------------------------- |
| startShoppingUrl  | */path/to/page (example)* |

### Property descriptions

**startShoppingUrl**: URL for "Start Shopping" button when wishlist is empty.

### Important notes

- Uses default configuration values if custom settings are missing or invalid.
- URL paths must point to valid pages on your site for navigation to work correctly.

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
