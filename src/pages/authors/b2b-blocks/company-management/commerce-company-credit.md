---
title: Company Credit
description: Company buyers view credit balances and transaction history through
  this block. Place it on company credit pages.
---

# Company Credit

Company buyers view credit balances and transaction history through this block. Place it on company credit pages.

## Requirements

Customers must log in to access this block. Enable company features and company credit in **Stores** > **Configuration** > **General** > **B2B Features** > **Enable Company** and **Stores** > **Configuration** > **Customers** > **Company Configuration** > **Enable Company Credit**.

## Configuration

Add this table to your document to configure the block:

| commerce-company-credit |      |
| ----------------------- | ---- |
| showHistory             | true |

### Property descriptions

**showHistory**: Controls whether to show company credit transaction history ('true') or only credit summary information ('false'). Set to `true` to enable this feature. Default: `true`.

### Important notes

- Requires user authentication. Unauthenticated users are automatically redirected to the login page.

## Page metadata

Configure page-level metadata in the document authoring table below:

| metadata      |                   |
| ------------- | ----------------- |
| Title         | Company Credit    |
| Robots        | noindex, nofollow |
| Cache Control | no-store          |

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
