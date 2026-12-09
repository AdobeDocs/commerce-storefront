---
title: Releases
description: Explore Commerce Storefront release highlights, breaking changes,
  component updates, and compatibility details.
---

# Releases

A suite release is a tested combination of storefront and drop-in versions. It gives you a reliable starting point for a new implementation.

## Update an existing storefront

If you already scaffolded or cloned the storefront, you do not need to upgrade to a new suite release. Your project is independent and can continue using its existing code. Suite releases are not packages, so you cannot install or update them as dependencies.

To receive updates, update your drop-in packages (`@dropins/*` and `@adobe/*`) separately. These packages follow semantic versioning, so minor and patch releases are non-breaking by contract. Run `npm outdated` to check which dependencies have newer versions available.

<InlineAlert slots="heading, text1" variant="info" />

### Looking for changes to a specific package?

Use the [changelog](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/changelog/) to browse every change by drop-in or package and
version.

## Documentation updates

Use the [Merchandising Services configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#merchandising-services-with-ccdm-context) to connect your storefront with the correct catalog headers instead of storefront services headers. Related multistore, indexing, launch, and recommendation topics link to this reference for setup details. This documentation update does not introduce a release suite or change package versions.

## Release suites

Each release suite has its own page with highlights, breaking changes, updated components, and compatibility details.

### 2026

| Release suite                                                                                       | Highlights                                                                                                   |
| --------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| [October 2026](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2026-10/)   | Public requisition lists; vaulted-card checkout; customizable product options; lazy-loaded sign-in           |
| [September 2026](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2026-09/) | Free gift selection; Google Pay and PayPal Buttons; multiple named wishlists; B2B Company Address Book       |
| [July 2026](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2026-07/)      | TypeScript 6.0 and ESLint 9; accessibility fixes; B2B Requisition List enhancements                          |
| [June 2026](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2026-06/)      | Seller-assisted buying; company hierarchy management; requisition list sharing; reactive PDP recommendations |
| [April 2026](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2026-04/)     | Stored payment methods; storefront-visible order comments; Product Recommendations v4                        |
| [March 2026](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2026-03/)     | Product videos; multi-store wishlist; checkout shipping customization; B2B Quick Order                       |
| [February 2026](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2026-02/)  | Document Authoring improvements; Universal Editor model v2; B2C and B2B drop-in updates                      |
| [January 2026](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2026-01/)   | B2C drop-ins v3.0.0; new B2B company, purchase order, quote, and requisition list components                 |

### 2025

| Release suite                                                                                     | Highlights                                                                            |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| [October 2025](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2025-10/) | Gift cards; Cart tiered pricing; bundle products in Wishlist and Product Details Page |
| [August 2025](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2025-08/)  | Cart removal undo; multi-step checkout; Product Discovery 2.0 event architecture      |
| [June 2025](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2025-06/)    | Four new drop-ins; Helix 5 boilerplate upgrade                                        |
| [April 2025](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2025-04/)   | Compatibility and drop-in package versions                                            |

### 2024

| Release suite                                                                                      | Highlights                                 |
| -------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| [December 2024](https://experienceleague.adobe.com/en/tools/commerce-storefront/releases/2024-12/) | Compatibility and drop-in package versions |
