---
title: Add product recommendations to a page
description: Choose a recommendation unit and add it to a storefront page using
  a product-recommendations block in Document Authoring.
---

# Add product recommendations to a page

Add a recommendation unit to a storefront page using a `product-recommendations` block. The unit you choose determines which products are recommended and whether the block needs product context.

## Before you begin

Ask your administrator to confirm that Product Recommendations is available for your Commerce backend and that you can create or use a recommendation unit. Your storefront must already support the recommendations block. Follow [the authoring steps](#how-to-enable-and-configure-product-recommendations), using the configuration examples below.

## Configuration

Add this table to your document to configure the block:

| product-recommendations |                                                  |
| ----------------------- | ------------------------------------------------ |
| recId                   | *2ed7ea09-d9bd-4691-91c3-2c0a6d4fd869 (example)* |
| currentsku              | *crz-eco-tr-std-2017 (example)*                  |
| currentprice            | *49.99 (example)*                                |
| referenceKey            | *summer-sale-cross-sell (example)*               |

- **recId**: Recommendation unit ID to render. One of `recId` or `referenceKey` must be set. When `referenceKey` is also set, `recId` is used only if no unit matches the reference key.

- **referenceKey**: Storefront reference key identifying the recommendation unit, passed to the drop-in as `label`. One of `recId` or `referenceKey` must be set. Takes precedence over `recId` when both are set.

- **currentsku**: Seed product SKU. Required on non-PDP pages for **anchor-based** recommendation unit types (for example, more-like-this, visual similarity, viewed-viewed, viewed-bought, bought-bought). On PDP pages, the boilerplate reads the seed SKU automatically from the Adobe Client Data Layer (ACDL).

- **currentprice**: Anchor product price (numeric). Required on non-PDP pages when the unit uses **dynamic or relative** price filter operators (Adobe Commerce Optimizer and Adobe Commerce as a Cloud Service only). Not required for static price filters—a fixed price range in the filter rule does not remove the need for a seed SKU on anchor-based types. On PDP pages, the boilerplate reads anchor price automatically from ACDL when needed.

### When product context is required

Whether a seed SKU or anchor price is required depends on the **recommendation unit type** and the **price filter operator**, not on each other:

| Unit type                                                                                         | Seed SKU     | Anchor price                                        |
| ------------------------------------------------------------------------------------------------- | ------------ | --------------------------------------------------- |
| **Anchor-based** (more-like-this, visual similarity, viewed-viewed, viewed-bought, bought-bought) | Required     | Only for dynamic or relative price filter operators |
| **Context-free** (most-viewed, most-purchased, and similar popularity or behavioral types)        | Not required | Not applicable                                      |

A **static** price filter defines a fixed price range in the filter rule. It does not mean the unit can run without an anchor product. For example, a more-like-this unit with a static price filter returns no products when the seed SKU is missing, but returns results with the seed SKU alone—`currentprice` is not required.

### Storefront block configuration

How you configure the block depends on the page type and unit type:

- **PDP pages**: Set only `recId`. The boilerplate supplies the seed SKU from ACDL product context. On Adobe Commerce Optimizer and Adobe Commerce as a Cloud Service it also sends the ACDL anchor price automatically; the backend applies it only when the unit's filter uses a dynamic or relative operator.
- **Non-PDP pages (PLP, cart, home, and so on)**: There is no product context on these pages. For **anchor-based** unit types, you must set `currentsku` in block config. Add `currentprice` only when the unit uses dynamic or relative price filter operators (Adobe Commerce Optimizer and Adobe Commerce as a Cloud Service only).
- **Context-free unit types on any page**: Set only `recId`. These popularity and behavioral units do not use a seed product.

<InlineAlert slots="heading, text1" variant="warning" />

### Important

- You must set `recId` or `referenceKey`. If both are set, the unit that matches `referenceKey` is shown. `recId` is used only when no unit matches the reference key.
- **PDP pages** require only `recId` or `referenceKey` to be set.
- **Other pages** require `currentSku`, plus either `recId` or `referenceKey`.

## How to enable and configure Product Recommendations

The Product Recommendations block can be configured on each page through Document Authoring. Follow the step-by-step guide below to enable and configure Product Recommendations:

### Create a recommendation unit

Create the recommendation unit in the Admin for your backend. Use the matching navigation below.

#### Adobe Commerce as a Cloud Service with Merchandising Services

For Adobe Commerce as a Cloud Service with Merchandising Services, create a recommendation unit for the catalog view that supplies products to your storefront. Use [Commerce Admin in Adobe Unified Experience](https://experienceleague.adobe.com/en/docs/commerce-admin/start/admin/admin-unified-experience) for the instance provisioned with CCDM.

If these screens are missing, confirm that the selected instance uses CCDM and that you opened Commerce Admin in Adobe Unified Experience.

1. In the Commerce Admin, go to **Merchandising** > **Recommendations**.
2. In **Catalog view**, select the catalog view for your storefront.
3. Follow [Create and manage recommendations](https://experienceleague.adobe.com/en/docs/commerce-admin/merchandising-with-ccdm/merchandising/recommendations/create) to create the recommendation unit.

The storefront connection must use the matching [Merchandising Services configuration](../developers/project-setup/commerce-configuration.md#headers).

#### Adobe Commerce Optimizer

Create a recommendation unit for the catalog view that supplies products to your storefront.

1. Log in to the Adobe Commerce Optimizer Admin.

2. On the Admin sidebar, go to **Merchandising** > **Recommendations**.

3. Follow [Create and manage recommendations](https://experienceleague.adobe.com/en/docs/commerce/optimizer/merchandising/recommendations/create) to create a recommendation unit.

#### Storefront Services context

For an Adobe Commerce environment using the Product Recommendations service, follow [Create a recommendation](https://experienceleague.adobe.com/en/docs/commerce/product-recommendations/admin/create). This uses a different configuration from Merchandising Services.

### Get the storefront reference key

Copy the identifier that your Admin provides for the recommendation unit. Adobe Commerce as a Cloud Service and Adobe Commerce Optimizer support storefront reference keys. For other environments or older units that show **Unit ID**, copy the unit ID instead.

For Adobe Commerce as a Cloud Service with Merchandising Services or Adobe Commerce Optimizer, the Recommendations workspace is under **Merchandising** > **Recommendations**.

1. Open the Recommendations workspace for your backend.

2. Open the recommendation unit's details. For Merchandising Services, select the information icon next to the recommendation name to open **Recommendation Unit details**.

3. Copy the storefront reference key or **Unit ID**, depending on what the unit shows. For Merchandising Services, copy the value in **Storefront reference key**.

For backend-specific details, see:

- [Get the storefront reference key for Merchandising Services](https://experienceleague.adobe.com/en/docs/commerce-admin/merchandising-with-ccdm/merchandising/recommendations/create#get-the-storefront-reference-key).
- [Get the storefront reference key for Adobe Commerce Optimizer](https://experienceleague.adobe.com/en/docs/commerce/optimizer/merchandising/recommendations/create#get-the-storefront-reference-key).
- [Get the storefront reference key for Product Recommendations](https://experienceleague.adobe.com/en/docs/commerce/product-recommendations/admin/create#get-the-storefront-reference-key).

Set `referenceKey` to the storefront reference key, or set `recId` to the unit ID, when configuring the recommendations block.

### Add and configure the recommendations block

You can configure each page to display a specific recommendation unit by setting either the recommendation unit ID (`recId`) or the storefront reference key (`referenceKey`). Use `referenceKey` for a storefront reference key or `recId` for a unit ID.

1. Open the page where you want to display the recommendation unit.

2. Create a new table in your document with the block name `product-recommendations`.

   For product detail pages, set either `recId` or `referenceKey` to match the recommendation unit you want to display. For example, using the storefront reference key:

   | product-recommendations |                        |
   | ----------------------- | ---------------------- |
   | referenceKey            | summer-sale-cross-sell |

   You can also use the recommendation unit ID directly:

   | product-recommendations |                                      |
   | ----------------------- | ------------------------------------ |
   | recId                   | 2ed7ea09-d9bd-4691-91c3-2c0a6d4fd869 |

   ### Note

   PDP pages require only `recId` or `referenceKey` to be set, as shown above.

   Other pages require `currentSku` plus either `recId` or `referenceKey`. For example:

   | product-recommendations |                                      |
   | ----------------------- | ------------------------------------ |
   | recId                   | 2ed7ea09-d9bd-4691-91c3-2c0a6d4fd869 |
   | currentsku              | crz-eco-tr-std-2017                  |

   This applies even when the unit uses a **static** price filter. The seed SKU is required; anchor price is not.

   **Non-PDP pages — dynamic or relative price filters** — also set `currentprice` on Adobe Commerce Optimizer or Adobe Commerce as a Cloud Service:

   | product-recommendations |                        |
   | ----------------------- | ---------------------- |
   | referenceKey            | summer-sale-cross-sell |
   | currentsku              | crz-eco-tr-std-2017    |
   | currentprice            | 49.99                  |

   **Non-PDP pages — context-free unit types** (most-viewed, most-purchased, and similar) — set only `recId`, same as on PDP.

3. Save the page and publish the change.

## Check the result

Preview the page and confirm that the selected recommendation unit appears. For a unit that needs a seed product, check the product context required by the examples above. Publish when the unit displays as expected; ask your administrator or developer to investigate an empty unit rather than changing its identifier at random.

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

See the [Section Metadata guide](../authors/authoring/section-metadata.md) for all available values and the [Page Metadata guide](../authors/authoring/page-metadata.md) for SEO and caching options.
