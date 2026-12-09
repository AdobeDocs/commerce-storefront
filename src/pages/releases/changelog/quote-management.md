---
title: Quote Management changelog
description: Track changes and updates to the Quote Management.
---

# Quote Management changelog

November 5, 2026

## Quote Management v1.3.1

Buyer-facing behavior is unchanged. This release updates the Quote Management source repository to use pnpm for development and release workflows.

[//]: # "Buyer-facing behavior is unchanged. This release...: ([#131](https://github.com/adobe-commerce/storefront-quote-management/pull/131))"

September 23, 2026

## Quote Management v1.3.0

**New features**

- **B2B company addresses**: Buyers can now select a company address book address, not just a personal customer address, when setting a quote's or quote template's shipping address. This is required once a company enables its address book, because the backend previously rejected customer addresses in that case.

[//]: # "B2B company addresses: ([#128](https://github.com/adobe-commerce/storefront-quote-management/pull/128))"

**Fixes**

- Fixed an ID-handling bug where an ID of `0`/`''` could be silently dropped, or a `null` ID sent to the backend instead of failing locally with a clear error.
- Fixed the address display showing a literal `null` region label (for example, "San Jose, null 95110") for company addresses without a region.

[//]: # "Fixed an ID-handling bug where an...: ([#128](https://github.com/adobe-commerce/storefront-quote-management/pull/128))"

[//]: # "Fixed the address display showing a...: ([#128](https://github.com/adobe-commerce/storefront-quote-management/pull/128))"

July 30, 2026

## Quote Management v1.2.1

**Infrastructure**

- **Drop-in SDK**: Rebuilt against Drop-in SDK 2.0.0, including the TypeScript 6.0 and ESLint 9 upgrade. No props, APIs, or behavior changed.

June 10, 2026

## Quote Management v1.2.0

**Infrastructure**

- **Node.js 22 LTS**: The package now builds and distributes using Node.js 22 LTS. The `engines.node` constraint has been removed as this drop-in targets browser environments exclusively.

March 24, 2026

## Quote Management v1.1.2

The Quote Management drop-in has been updated with the following changes:

- **Language definition merge fix** - User-provided `langDefinitions` passed to the initializer are now correctly merged with the drop-in's bundled defaults. Label and placeholder overrides now take effect as expected instead of being silently ignored.

[//]: # "Language definition merge fix: (<Link href={\"https://github.com/adobe-commerce/storefront-quote-management/pull/89\"} text={\"#89\"} />)"

February 17, 2026

## Quote Management v1.1.0

The Quote Management drop-in has been updated with the following changes:

- **Quote template expiration dates** - New `setQuoteTemplateExpirationDate` API enables managing expiration dates for quote templates, with a new modal component for setting dates through a user-friendly interface.
- **Catalog discount display** - Added `row_catalog_discount` field to display catalog discounts in quote item line items, providing better pricing transparency.
- **Dropdown selection fix** - Fixed dropdown selection behavior in ItemsQuotedTemplate for improved usability.

[//]: # "Quote template expiration dates: (<Link href={\"https://github.com/adobe-commerce/storefront-quote-management/pull/78\"} text={\"#78\"} />)"

[//]: # "Catalog discount display: (<Link href={\"https://github.com/adobe-commerce/storefront-quote-management/pull/80\"} text={\"#80\"} />)"

[//]: # "Dropdown selection fix: (<Link href={\"https://github.com/adobe-commerce/storefront-quote-management/pull/81\"} text={\"#81\"} />)"

January 8, 2026

## Quote Management v1.0.0

**Initial release** of the Quote Management drop-in for B2B negotiable quote workflows. This drop-in enables comprehensive quote management:

**Quote Creation and Management**

- **Request quotes from cart** - B2B buyers can request negotiable quotes directly from their shopping cart, converting cart contents into a quote for negotiation ([#731](https://github.com/hlxsites/aem-boilerplate-commerce/pull/731)).
- **Quote list management** - View and manage all active, submitted, and completed quotes with filtering and sorting capabilities ([#782](https://github.com/hlxsites/aem-boilerplate-commerce/pull/782)).
- **Quote updates** - Handle quote updates and status changes throughout the negotiation lifecycle ([#901](https://github.com/hlxsites/aem-boilerplate-commerce/pull/901)).

**Quote Templates**

- **Quote template list** - View and manage quote templates for recurring purchases, displaying template details and usage history ([#884](https://github.com/hlxsites/aem-boilerplate-commerce/pull/884)).
- **Quote template details** - Detailed view of quote templates including product listings, pricing, and terms ([#892](https://github.com/hlxsites/aem-boilerplate-commerce/pull/892)).
- **Create quotes from templates** - Generate new quotes from saved templates for streamlined repeat ordering ([#1014](https://github.com/hlxsites/aem-boilerplate-commerce/pull/1014)).

**Quote Checkout**

- **Quote-specific checkout flow** - Dedicated checkout containers for quote orders with quote summaries and special handling ([#890](https://github.com/hlxsites/aem-boilerplate-commerce/pull/890)).
- **Quote ownership validation** - Checkout button is disabled for users who are not the quote owner, preventing unauthorized quote submission ([#1014](https://github.com/hlxsites/aem-boilerplate-commerce/pull/1014)).

**File Attachments**

- **File upload for quotes** - Attach supporting documents to quotes during creation and negotiation ([#1002](https://github.com/hlxsites/aem-boilerplate-commerce/pull/1002)).
- **File type restrictions** - File uploads are restricted to match Luma functionality, ensuring consistent file handling across platforms ([#1002](https://github.com/hlxsites/aem-boilerplate-commerce/pull/1002)).

**Address Management**

- **Save addresses during quote creation** - New addresses entered during quote creation are automatically saved to the customer's address book for future use ([#999](https://github.com/hlxsites/aem-boilerplate-commerce/pull/999)).

**User Experience**

- **Dynamic quote minimum amount** - Quote interface displays dynamic minimum order amounts with enhanced user feedback when amounts aren't met ([#970](https://github.com/hlxsites/aem-boilerplate-commerce/pull/970)).
- **Quotes menu navigation** - Fixed navigation issue where quotes menu incorrectly redirected to main account page ([#985](https://github.com/hlxsites/aem-boilerplate-commerce/pull/985)).

**Testing**

- **Cypress E2E tests** - Comprehensive automated testing for quote management workflows ([#1001](https://github.com/hlxsites/aem-boilerplate-commerce/pull/1001)).

**Version Updates**

- **Beta to stable progression** - Updated through beta versions (alpha21, alpha22, beta1, beta2) to stable 1.0.0 release ([#906](https://github.com/hlxsites/aem-boilerplate-commerce/pull/906), [#916](https://github.com/hlxsites/aem-boilerplate-commerce/pull/916), [#1009](https://github.com/hlxsites/aem-boilerplate-commerce/pull/1009), [#1013](https://github.com/hlxsites/aem-boilerplate-commerce/pull/1013)).
