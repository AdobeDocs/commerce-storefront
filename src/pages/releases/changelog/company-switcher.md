---
title: Company Switcher changelog
description: Track changes and updates to the Company Switcher.
---

# Company Switcher changelog

November 5, 2026

## Company Switcher v1.3.1

Shopper-facing behavior is unchanged. This release updates the Company Switcher source repository to use pnpm for development and release workflows.

[//]: # "Shopper-facing behavior is unchanged. This release...: ([#76](https://github.com/adobe-commerce/storefront-company-switcher/pull/76))"

September 23, 2026

## Company Switcher v1.3.0

**New features**

- **Catalog view scoping**: The company switcher now fetches each company's assigned catalog view on load and on switch, and stamps `AC-View-Id`/`AC-Catalog-View-Access-Token` headers on shared GraphQL requests, so catalog data is automatically scoped to the active company's catalog view. Resets to the default view on logout or clear.

[//]: # "Catalog view scoping: ([#72](https://github.com/adobe-commerce/storefront-company-switcher/pull/72))"

July 30, 2026

## Company Switcher v1.2.1

**Infrastructure**

- **Drop-in SDK**: Rebuilt against Drop-in SDK 2.0.0, including the TypeScript 6.0 and ESLint 9 upgrade. No props, APIs, or behavior changed.

June 10, 2026

## Company Switcher v1.2.0

**New features**

- **Configurable company list page size**: New optional `size` prop on `CompanySwitcher` controls the GraphQL `pageSize` for `customer.companies`, defaulting to 100 instead of the API's typical cap of 20. `getCustomerCompanyInfo` accepts `{ size }` and caches results per page size. `CustomerFragment` restored for GraphQL extensibility.

[//]: # "Configurable company list page size: ([#33](https://github.com/adobe-commerce/storefront-company-switcher/pull/33))"

**Infrastructure**

- **Node.js 22 LTS**: The package now builds and distributes using Node.js 22 LTS. The `engines.node` constraint has been removed as this drop-in targets browser environments exclusively.

March 24, 2026

## Company Switcher v1.1.1

The Company Switcher drop-in has been updated with the following changes:

- **Language definition merge fix** - User-provided `langDefinitions` passed to the initializer are now correctly merged with the drop-in's bundled defaults. Label and placeholder overrides now take effect as expected instead of being silently ignored.

[//]: # "Language definition merge fix: (<Link href={\"https://github.com/adobe-commerce/storefront-company-switcher/pull/26\"} text={\"#26\"} />)"

February 17, 2026

## Company Switcher v1.1.0

The Company Switcher drop-in has been updated with the following changes:

- **Drop-in SDK upgrade** - Updated to Drop-in SDK \~1.7.0. No user-facing changes in this release.

January 8, 2026

## Company Switcher v1.0.0

**Initial beta release** of the Company Switcher drop-in for multi-company B2B scenarios. This drop-in enables B2B users to switch between multiple companies:

**Core Features**

- **Multi-company context switching** - B2B users can switch between multiple companies they belong to, with automatic context updates throughout the storefront ([#701](https://github.com/hlxsites/aem-boilerplate-commerce/pull/701)).
- **Page reload on company change** - Company switching triggers page reloads to ensure complete data consistency and proper context switching across all components ([#976](https://github.com/hlxsites/aem-boilerplate-commerce/pull/976)).
- **Context-aware redirects** - Intelligent redirection system redirects users to appropriate pages when switching companies, handling order details, purchase orders, and quote templates ([#976](https://github.com/hlxsites/aem-boilerplate-commerce/pull/976)).

**Integration**

- **Commerce Account Navigation integration** - Seamlessly integrates with the Commerce Account Navigation block, updating menu visibility based on company context and permissions ([#797](https://github.com/hlxsites/aem-boilerplate-commerce/pull/797), [#797](https://github.com/hlxsites/aem-boilerplate-commerce/pull/797)).
- **Automatic navigation updates** - Account navigation automatically refreshes when company context changes, showing appropriate menu items for the selected company ([#797](https://github.com/hlxsites/aem-boilerplate-commerce/pull/797)).

**Product Availability**

- **Product availability validation** - Automatically validates product availability when switching companies, redirecting to 404 when products are not available for the selected company ([#982](https://github.com/hlxsites/aem-boilerplate-commerce/pull/982)).

**Company Filtering**

- **Inactive company filtering** - Inactive companies are automatically filtered from the company switcher, preventing users from switching to deactivated companies ([#1003](https://github.com/hlxsites/aem-boilerplate-commerce/pull/1003), [#1024](https://github.com/hlxsites/aem-boilerplate-commerce/pull/1024)).
