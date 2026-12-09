---
title: Page Metadata
description: Configure page-level SEO, caching, social sharing, structured data,
  and commerce properties like sku using page metadata tables in document
  authoring.
---

# Page Metadata

Page metadata controls page-level settings. Add a metadata table to your document to configure SEO, caching, social sharing, and structured data — and to pass commerce properties like `sku` to blocks that need them.

## What is page metadata?

Page metadata is a special table that controls page-level properties. Unlike [section metadata](./section-metadata.md), which styles sections, page metadata affects the entire page — its SEO, caching behavior, social sharing appearance, and commerce-specific settings such as which product to display.

### Page vs. Section metadata

- **Page metadata** — Controls SEO, caching, and page structure (added to the `metadata` table)
- **Section metadata** — Controls section styling and visual presentation (added to the `section-metadata` table)

Both can be used on the same page but serve different purposes.

## How to use page metadata

Follow [Add page metadata](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/add-page-metadata/) to create or update a metadata table and check the published result. Use the examples and property lists below to choose its values.

## Examples

These examples show common page metadata configurations for different types of commerce pages. Each example demonstrates how the metadata table appears in your document and explains why specific properties are used.

### Basic page metadata

For a standard product page:

| metadata    |                                                                                         |
| ----------- | --------------------------------------------------------------------------------------- |
| Title       | Premium Running Shoes                                                                   |
| Description | Lightweight running shoes with advanced cushioning for maximum comfort and performance. |
| Keywords    | running shoes, athletic footwear, sports shoes                                          |

### Cart or checkout page metadata

For pages with sensitive content that should not be cached or indexed:

| metadata      |                   |
| ------------- | ----------------- |
| Title         | Shopping Cart     |
| Robots        | noindex, nofollow |
| Cache Control | no-store          |

### Page with social sharing

For pages optimized for social media sharing:

| metadata       |                                                                                        |
| -------------- | -------------------------------------------------------------------------------------- |
| Title          | Premium Running Shoes                                                                  |
| Description    | Lightweight running shoes with advanced cushioning.                                    |
| og:type        | product                                                                                |
| og:title       | Premium Running Shoes - Best Athletic Footwear                                         |
| og:description | Experience ultimate comfort with our premium running shoes.                            |
| og:image       | [https://example.com/images/shoes-hero.jpg](https://example.com/images/shoes-hero.jpg) |

### Product on a marketing page

For a campaign or landing page that features one specific product, add a `sku` row so the `product-details` block knows which product to render. Without this row the block has no SKU to work with and the page will not display a product.

| metadata |              |
| -------- | ------------ |
| Title    | New Arrivals |
| sku      | HOODIE-001   |

### Page with custom template

For account pages using the Columns layout template:

| metadata |                    |
| -------- | ------------------ |
| Title    | My Addresses       |
| Template | Addresses, Columns |
| Robots   | noindex, nofollow  |

## Available metadata properties

The metadata table accepts two kinds of properties: commerce properties that blocks read directly, and standard page properties for SEO, caching, and social sharing.

### Commerce properties

| Property | Purpose                                                                                                                                     | Example value |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| `sku`    | Tells the `product-details` block which product to display on pages where the SKU is not in the URL, for example a campaign or landing page | `HOODIE-001`  |

### Page properties

| Property         | Purpose                                      | Common values                                    |
| ---------------- | -------------------------------------------- | ------------------------------------------------ |
| `Title`          | Page title in browser tab and search results | `Cart`, `Checkout`, `Product Name`               |
| `Description`    | Page description for search results          | Product or page description (150-160 characters) |
| `Keywords`       | SEO keywords (optional)                      | `shoes, running, athletic`                       |
| `Robots`         | Search engine indexing                       | `noindex, nofollow`, `index, follow`             |
| `Cache Control`  | Page caching behavior                        | `no-store`, `max-age=3600`                       |
| `Template`       | Page layout template                         | `Columns`, `Addresses, Columns`                  |
| `Theme`          | Visual theme                                 | `dark`, `light`                                  |
| `og:type`        | Social media content type                    | `product`, `website`                             |
| `og:title`       | Social sharing title                         | Product or page name                             |
| `og:description` | Social sharing description                   | Product or page description                      |
| `og:image`       | Social sharing image URL                     | Full URL to product or page image                |
| `json-ld`        | Structured data for search engines           | JSON-LD string for products, breadcrumbs         |

<InlineAlert slots="heading, text1" variant="info" />

### Quick tips

- Use `noindex, nofollow` for checkout, cart, and account pages
- Use `no-store` for pages with sensitive or personalized content
- Keep titles under 60 characters and descriptions under 160 characters
