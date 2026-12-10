---
title: Product Details Containers
description: Overview of Product Details drop-in containers. Add to Cart and
  wishlist buttons use block composition, not the slots on this drop-in's
  composed containers (see the Slots topic).
---

# Product Details Containers

The Product Details drop-in provides pre-built container components for integrating into your storefront.

## What are Containers?

Containers are pre-built UI components that combine functionality, state management, and presentation. They provide a complete solution for specific features and can be customized through props, slots, and CSS.

## Available Containers

<InlineAlert slots="heading, text1" variant="warning" />

### Caution

The monolithic `ProductDetails` container is deprecated. It is not used in the Commerce boilerplate. Do not use it for new work. Compose the smaller containers in this table instead (for example, [ProductHeader](./product-header.md), [ProductGallery](./product-gallery.md), [ProductPrice](./product-price.md), and [ProductOptions](./product-options.md)), then use [Slots](../slots.md) on each container when you need slot-based customization.

Add to Cart, Add to Wishlist, and similar primary actions are not provided through the Product Details slots in the [Slots](../slots.md) table. The storefront composes them in the product-details block using separate mount points and the Wishlist or cart patterns described in [Add to Cart and Add to Wishlist](../slots.md#add-to-cart-and-add-to-wishlist) on that page.

| Container                                                       | Description                                                                                              |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| [ProductAttributes](./product-attributes.md)                    | Configure the `ProductAttributes` container for the product details page drop-in component.              |
| [ProductCustomizableOptions](./product-customizable-options.md) | Renders selectable add-ons and shopper-input fields for customizable product options.                    |
| [ProductDownloadableOptions](./product-downloadable-options.md) | Renders the downloadable link selection UI for downloadable product types.                               |
| [ProductDescription](./product-description.md)                  | Configure the `ProductDescription` container for the product details page drop-in component.             |
| [ProductDetails container (deprecated)](./product-details.md)   | Deprecated monolithic container. See the caution above and the linked topic for configuration and slots. |
| [ProductGallery](./product-gallery.md)                          | Configure the `ProductGallery` container for the product details page drop-in component.                 |
| [ProductGiftCardOptions](./product-gift-card-options.md)        | *Enrichment needed - add description to `_dropin-enrichments/product-details/containers.json`*           |
| [ProductHeader](./product-header.md)                            | Configure the `ProductHeader` container for the product details page drop-in component.                  |
| [ProductOptions](./product-options.md)                          | Configure the `ProductOptions` container for the product details page drop-in component.                 |
| [ProductPrice](./product-price.md)                              | Configure the `ProductPrice` container for the product details page drop-in component.                   |
| [ProductQuantity](./product-quantity.md)                        | Configure the `ProductQuantity` container for the product details page drop-in component.                |
| [ProductShortDescription](./product-short-description.md)       | Configure the `ProductShortDescription` container for the product details page drop-in component.        |

<InlineAlert slots="heading, text1" variant="info" />

### Tip

Each container is designed to work independently but can be composed together to create comprehensive user experiences.
