---
title: Product Discovery
description: Learn about the purpose, features, and use cases for the Product
  Discovery drop-in component.
---

# Product Discovery

The Product Discovery drop-in enables you to display and customize product search results, category listings, and faceted navigation within your storefront.

The Product Discovery drop-in component provides a set of modular, event-driven containers—such as product lists, facets, sort controls, and pagination—that can be used individually or composed together to build tailored product listing pages (PLPs), category pages, and quick search experiences.

Each container reacts to search events orchestrated by the **[search](./functions.md)** API functions, ensuring the UI stays in sync as shoppers search, filter, sort, and paginate through results. Multiple search instances can run on the same page using scoped contexts, allowing for features like a full-page PLP and a quick search overlay.

## Data Flows

### PLP Search

![Event Driven Architecture — Search](../../images/5b73332eefb2-diagram.png)

Event Driven Architecture — Search

### Scoped Quick Search Flow (pop-over)

![Event Driven Architecture — Quick Search](../../images/0142177b8ea2-diagram.png)

Event Driven Architecture — Quick Search

## Core Design Principles

- **Event-Driven**: Container communication via a central event bus
- **Modular**: UI is split into purpose-specific containers
- **Scoped**: Supports multiple isolated search instances with full ACDL compliance

## Key capabilities

- Composable. Use `SearchResults`, `Facets`, `Pagination`, and `SortBy` containers to build your desired layout.
- Scoped search contexts to support multiple independent search areas on a single page (for example, PLP and quick search).
- Slot-based customization: extend or replace UI parts, such as headers, footers, or product action areas.
- Pre-selected filters, sort order, and pagination stay in sync with the current search state.
- Pre-integrated data collection events compatible with ACDL for each stage of the search lifecycle.

## Use cases

- Product listing pages (PLPs) – Display results by filtering, sorting, and paginating.
- Category pages – Show products and refinements scoped to a specific category.
- Quick search overlays to provide instant results as shoppers type.

## Supported Commerce features

The following table provides an overview of the Adobe Commerce features that the Product Discovery drop-in component supports:

| Feature                                                                         | Status    |
| ------------------------------------------------------------------------------- | --------- |
| Simple Product View                                                             | Supported |
| Complex Product View                                                            | Supported |
| Simple-like product types (simple, virtual, downloadable) in catalog and search | Supported |
| Virtual products in search results and PLP                                      | Supported |
| Category and search PLPs with facets, sort, and pagination                      | Supported |
| Configurable page size on product listing (block configuration)                 | Supported |
| Custom product attributes on the product listing                                | Supported |
| Store code in the URL path with filters and search state                        | Supported |

<InlineAlert slots="heading, text1, text2" variant="info" />

### Listings, URLs, and special product types

If a virtual product appears in Product Discovery or PLP results but a shopper action fails, validate SKU formatting, product URL paths, and storefront configuration first. Do not assume PLP or search is missing virtual-product support.

Ordinary simple, virtual, and downloadable products fit default listing cards. Product types that need extra inputs not shown on a default card—such as virtual gift cards with amount or message fields—may still need custom listing or PDP behavior.
