---
title: Product Details Page
description: Learn about the purpose, features, and use cases of the product
  details page drop-in component.
---

# Product Details Page

The product details page (PDP) drop-in renders the full product page from a set of composable containers — gallery, header, price, options, quantity, and more. Each container is independently customizable through props, slots, and CSS, and you can rearrange, replace, or remove any container without touching the others.

The image below shows the different containers that make up the product details page.

![The different containers that make up the product details page.](../../images/fada93d53562-product-details-anatomy-developers.png)

The different containers that make up the product details page.

- **Product Gallery** - displays the product images and videos. See [`ProductGallery`](./containers/product-gallery.md).

- **Product Header** - displays the product name and SKU. See [`ProductHeader`](./containers/product-header.md).

- **Product Price** - displays the product price and special price. See [`ProductPrice`](./containers/product-price.md).

- **Product Gift Card Options** - displays the product gift card options. See [`ProductGiftCardOptions`](./containers/product-gift-card-options.md).

- **Product Short Description** - displays the product short description. See [`ProductShortDescription`](./containers/product-short-description.md).

- **Product Options** - displays the product options (size, color, and so on). See [`ProductOptions`](./containers/product-options.md).

- **Product Customizable Options** - displays selectable add-ons and user-input fields, such as engraving text or a preferred date. See [`ProductCustomizableOptions`](./containers/product-customizable-options.md).

- **Product Downloadable Options** - displays the downloadable link selection UI so shoppers can choose which files to include in their purchase. Not shown in image — renders only for downloadable product types. See [`ProductDownloadableOptions`](./containers/product-downloadable-options.md).

- **Product Quantity** - displays the product quantity selector. See [`ProductQuantity`](./containers/product-quantity.md).

- **Add to Cart and Wishlist Buttons** - rendered by the block, not the drop-in, so they can be rearranged or restyled in the block code.

- **Product Description** - displays the product description. See [`ProductDescription`](./containers/product-description.md).

- **Product Attributes** - displays the product attributes. See [`ProductAttributes`](./containers/product-attributes.md).

The practical application of rendering different product types is to provide a consistent user experience across different products. For example, a simple product can be rendered with a single price and quantity, while a complex product can be rendered with multiple options that combine into product variants. This flexibility allows you to showcase a wide range of products in a consistent and user-friendly manner. These product types allow you to cater to diverse customer needs, streamline operations, and enhance the shopping experience.

All containers in the product-details drop-in support **scoped contexts**, allowing multiple independent PDP instances to run on the same page and enabling features like product comparison, related products, and quick product previews without conflicts.

## Use cases

The PDP component provides a variety of fully-customizable controls to showcase your products according to your brand's aesthetics and build interactive experiences that engage customers. Use cases include:

- **Image Carousel**: Display multiple product images and videos in a carousel format, allowing users to browse product images, videos, and other details.
- **Product Information**: Showcase detailed product information, including pricing, descriptions, and specifications.
- **Product Variants**: Display product variants like colors, sizes, and styles for user selection.
- **Product Reviews**: Include user reviews and ratings to provide social proof and help users make informed purchasing decisions.
- **Customization Options**: Customize the appearance and behavior of the drop-in component to align with your brand's design aesthetic and user experience goals.

## Supported Commerce features

The following table provides an overview of the Adobe Commerce features that the PDP drop-in component supports:

| Feature                                                                                                | Status    |
| ------------------------------------------------------------------------------------------------------ | --------- |
| Bundle product type                                                                                    | Supported |
| Configurable product type                                                                              | Supported |
| Image gallery                                                                                          | Supported |
| Product videos in gallery                                                                              | Supported |
| Custom numeric attribute formatting (opt-in `formatValue` prop)                                        | Supported |
| Downloadable product options                                                                           | Supported |
| Customizable options: priced choices (dropdown menus, radio buttons, checkboxes, multi-select options) | Supported |
| Customizable options: shopper-input fields (text, multiline text, date, date/time, time)               | Supported |
| Grouped products                                                                                       | Roadmap   |
| Product details                                                                                        | Supported |
| Simple product type                                                                                    | Supported |
| Virtual product type                                                                                   | Supported |
| Zoom                                                                                                   | Supported |

<InlineAlert slots="heading, text1" variant="info" />

### Customizable option limits

Option prices appear beside choices and input labels. Selecting a choice or entering a value
does not update the displayed product total. Required options and text-length constraints do not
block **Add to Cart**. File uploads are not supported, and file controls are disabled.

<InlineAlert slots="heading, text1, text2" variant="info" />

### Virtual products on the PDP

Standard virtual products are supported because Catalog Service maps simple, virtual, downloadable, and gift card product types to `simpleProductViews`. If the PDP loads but add-to-cart fails, check storefront SKU and URL rules first (for example, lowercase product URLs). Read [SEO indexing](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/seo/indexing/) and [AEM prerender](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/aem-prerender/) before you treat the issue as an unsupported product type.

Separately, product types that need extra shopper inputs not included in the default PDP—such as virtual gift cards with recipient fields or complex custom options—remain partially supported until you add custom containers or validation.

## Render product types

The PDP component renders product types configured in your Adobe Commerce instance using data from the [Catalog Service GraphQL API](https://developer.adobe.com/commerce/webapi/graphql/schema/catalog-service/). Adobe Commerce supports seven product types, but the Catalog Service GraphQL API schema maps these to two types:

- *Simple products* are products that are defined with a single price and quantity. Catalog Service maps the simple, virtual, downloadable, and gift card product types to [simpleProductViews](https://developer.adobe.com/commerce/webapi/graphql/schema/catalog-service/queries/products/#return-details-about-a-simple-product).
- *Complex products* comprise multiple simple products. The component simple products can have different prices. A complex product can also be defined so that the shopper can specify the quantity of component simple products. Catalog Service maps the configurable, bundle, and grouped product types to [complexProductViews](https://developer.adobe.com/commerce/webapi/graphql/schema/catalog-service/queries/products/#return-details-about-a-complex-product).

  ### Pro tip!

  Go to the [Commerce APIs
  &#x20;   Playground](https://experienceleague.adobe.com/en/tools/commerce-storefront/playgrounds/commerce-services/)
  and run the `product` query to see the product data structure for different product types.

## Product metadata and SEO

Generating product metadata is crucial for optimizing search engine visibility, enhancing user experience, integrating with social media, supporting ecommerce functionality, ensuring compliance, and enabling data-driven decision-making.

The Commerce boilerplate provides a [metadata generation script](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/seo/metadata/#generate-metadata) that fetches product data from the Catalog Service GraphQL API and generates meta tags and structured data in JSON-LD format. The script writes the metadata to an Excel file, which you can upload to Edge Delivery Services.
