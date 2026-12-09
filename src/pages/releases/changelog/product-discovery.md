---
title: Product Discovery changelog
description: Track changes and updates to the Product Discovery.
---

# Product Discovery changelog

November 5, 2026

## Product Discovery v3.1.3

### Improvements and fixes

- **Sorting by attribute code**: Product sorting now preserves attribute codes that contain underscores, such as `temperature_max`, and sends the requested sort direction. Previously, these codes were cut off at the first underscore.

[//]: # "Sorting by attribute code: ([#112](https://github.com/adobe-commerce/storefront-search-dropin/pull/112))"

### Infrastructure

- **Source development**: The Product Discovery source repository now uses pnpm for development and release workflows.

[//]: # "Source development: ([#113](https://github.com/adobe-commerce/storefront-search-dropin/pull/113))"

September 23, 2026

## Product Discovery v3.1.2

The Product Discovery drop-in has been updated with the following accessibility fixes:

- **Facet headings**: Facet titles (Categories, Price, and so on) now render as real headings instead of plain text, so screen reader users can navigate by heading structure, WCAG 1.3.1. A new `FacetHeading` slot lets you override the markup.
- **Accessible names**: Product image links, price links, and the "Clear all" button now have descriptive accessible names, WCAG 2.4.4/2.4.6/4.1.2.
- **Facet groups**: Facet filter groups are now programmatically associated with their header label via `role="group"` and `aria-labelledby`, WCAG 1.3.1. The price-range facet uses `role="radiogroup"` so every option announces the group label, WCAG 4.1.2.

[//]: # "Facet headings: ([#102](https://github.com/adobe-commerce/storefront-search-dropin/pull/102))"

[//]: # "Accessible names: ([#104](https://github.com/adobe-commerce/storefront-search-dropin/pull/104))"

[//]: # "Facet groups: ([#100](https://github.com/adobe-commerce/storefront-search-dropin/pull/100), [#101](https://github.com/adobe-commerce/storefront-search-dropin/pull/101))"

[//]: # "Facet groups: ([#105](https://github.com/adobe-commerce/storefront-search-dropin/pull/105))"

July 30, 2026

## Product Discovery — no user-facing changes

This suite does not add user-facing Product Discovery changes beyond the pinned version.

June 10, 2026

## Product Discovery v3.1.1

**Improvements and fixes**

- **Localizable SortBy labels**: All sort option labels in the SortBy dropdown — including Position and Relevance — are now overridable via AEM placeholders. This allows consistent localization across all store view languages without custom code.

[//]: # "Localizable SortBy labels: ([#94](https://github.com/adobe-commerce/storefront-search-dropin/pull/94))"

**Infrastructure**

- **Node.js 22 LTS**: The package now builds and distributes using Node.js 22 LTS. The `engines.node` constraint has been removed as this drop-in targets browser environments exclusively.

March 24, 2026

## Product Discovery v3.1.0

The Product Discovery drop-in has been updated with the following changes:

- **Pathname with store code** - Pathname handling is fixed when the store code is present in the URL. The condition that checks whether the pathname ends with `search` was corrected, so category detection and quick search work correctly in multi-store setups.
- **Filter state and pagination** - URL manipulation has been moved out of the drop-in into the boilerplate. Filter state resets to page one when filters change, and the function defaults to page one for consistent pagination. Includes the boilerplate integration ([#1119](https://github.com/hlxsites/aem-boilerplate-commerce/pull/1119)).
- **PLP page size** - The page size is configurable via the block configuration and defaults to 9. It includes instrumentation for the Universal Editor ([#1143](https://github.com/hlxsites/aem-boilerplate-commerce/pull/1143)).
- **Custom PLP attributes** - Custom product attributes can be added to the product listing page.

[//]: # "Pathname with store code: (<Link href={\"https://github.com/adobe-commerce/storefront-search-dropin/pull/88\"} text={\"#88\"} />, <Link href={\"https://github.com/adobe-commerce/storefront-search-dropin/pull/91\"} text={\"#91\"} />)"

[//]: # "Filter state and pagination: (<Link href={\"https://github.com/adobe-commerce/storefront-search-dropin/pull/86\"} text={\"#86\"} />)"

[//]: # "Custom PLP attributes: (<Link href={\"https://github.com/adobe-commerce/storefront-search-dropin/pull/89\"} text={\"#89\"} />)"

February 17, 2026

## Product Discovery v3.0.0

The Product Discovery drop-in has been updated with the following changes:

- **Drop-in SDK upgrade** - Updated to Drop-in SDK \~1.7.0. No user-facing changes in this release.

January 8, 2026

## Product Discovery v3.0.0

**Major version upgrade** with price display and search improvements. The Product Discovery drop-in has been updated to include the following changes:

**Improvements**

- **Final price display** - Products with special pricing now correctly display both the final (sale) price and the crossed-out regular price. This applies to both simple and complex products, ensuring customers can see the discount they're receiving.
- **Currency code validation** - Invalid or unsupported currency codes now automatically fall back to USD, preventing crashes and ensuring prices always display correctly even with malformed data.
- **URL parameter search handling** - Fixed search functionality when URL parameters are present. B2C search results now correctly parse and apply filters, sorting, pagination, and search queries from URL parameters, resolving issues where searches would fail to return results.
- **Facet checkbox rendering** - Fixed rendering issues with facet checkboxes by properly managing state immutability. Checkboxes now correctly reflect selection state and respond to user interactions.
- **Revised Adobe Commerce Drop-in License Agreement** - Updated license agreement to current terms. Drop-ins are now exclusively licensed for Adobe Commerce as a Cloud Service (ACCS) and Adobe Commerce Optimizer (ACO). Use on on-premise or Platform-as-a-Service (PaaS) deployments is not permitted under the license agreement.

[//]: # "Final price display: (<Link href={\"https://github.com/adobe-commerce/storefront-search-dropin/pull/75\"} text={\"#75\"} />)"

[//]: # "Currency code validation: (<Link href={\"https://github.com/adobe-commerce/storefront-search-dropin/pull/77\"} text={\"#77\"} />)"

[//]: # "URL parameter search handling: (<Link href={\"https://github.com/adobe-commerce/storefront-search-dropin/pull/78\"} text={\"#78\"} />)"

[//]: # "Facet checkbox rendering: (<Link href={\"https://github.com/adobe-commerce/storefront-search-dropin/pull/79\"} text={\"#79\"} />)"

[//]: # "Revised Adobe Commerce Drop-in License Agreement: (<Link href={\"https://github.com/adobe-commerce/storefront-search-dropin/pull/74\"} text={\"#74\"} />)"

October 14, 2025

## Product Discovery v2.1.0

The Product Discovery drop-in has been updated to include the following changes:

- **Header inspection now available**: The getFetchGraphQlHeader method lets developers retrieve individual GraphQL request headers for debugging and inspection.
- **More search filter options**: The SearchFilter model now supports additional operators including contains, startsWith, and eq for more flexible product search and filtering.
- **Better facet accessibility**: Checkbox naming now uses unique IDs that combine attribute and bucket title, preventing duplicate name attributes and ensuring proper form behavior and accessibility compliance.

[//]: # "Header inspection now available: (<Link href={\"https://github.com/adobe-commerce/storefront-search-dropin/pull/66\"} text={\"#66\"} />)"

[//]: # "More search filter options: (<Link href={\"https://github.com/adobe-commerce/storefront-search-dropin/pull/71\"} text={\"#71\"} />)"

[//]: # "Better facet accessibility: (<Link href={\"https://github.com/adobe-commerce/storefront-search-dropin/pull/68\"} text={\"#68\"} />)"

August 18, 2025

## Product Discovery v2.0.0

**Major Version Release**: Product Discovery has been completely redesigned with a new event-driven architecture and breaking changes that require implementation updates.

- **Event-driven architecture**: Complete redesign featuring a modern event-driven architecture that provides enhanced performance and improved container interfaces for better responsiveness and maintainability.
- **Breaking changes**: This major version includes breaking changes to the API structure, event handling, and component interfaces. Existing implementations will need to be updated to use the new architecture and updated container interfaces.
- **Enhanced documentation**: Updated documentation with comprehensive new diagrams including PopOver and Search flow diagrams (SVG format) to better illustrate the new architecture and user interaction patterns.
- **Updated containers**: Facets.
- **New containers**: SortBy, Pagination, SearchResults.

August 12, 2025

## Product Discovery v1.1.0

The Product Discovery drop-in has been updated to include the following changes:

- **Added custom transformer support**: Introduced custom transformer functionality for `ProductSearchResult` in the API configuration, allowing developers to merge default and custom transformations with comprehensive unit test coverage for validation.
- **Enhanced Facets with new slots**: Added `FacetBucketLabel` slot to the Facets component with improved context handling and updated the label display to include count information for better user experience.
- **Added data model extensibility**: Enhanced the Product Discovery drop-in with improved data model extensibility, including custom transformer support for the `transformProduct` function, updated `ProductActions` component integration, and comprehensive unit test coverage.
- **Fixed missing Channel Field**: Added the `channel` attribute to all Adobe Experience Platform (AEP) events including `searchResponseReceived`, ensuring complete event data collection as part of the global storefront context with updated unit test coverage.
- **Fixed invalid currency handling**: Resolved currency-related issues and updated package versions to use the latest released library versions for improved stability.

June 25, 2025

## Product Discovery v1.1.0

Initial release of the Product Discovery drop-in component, including accompanying [developer](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/product-discovery/) documentation.

This component provides a variety of fully-customizable controls to showcase your products (according to your brand's aesthetics) and build interactive experiences that engage customers.
