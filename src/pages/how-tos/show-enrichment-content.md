---
title: Show enrichment content for selected products or categories
description: Create enrichment documents and set their matching metadata so
  supporting content appears for selected products or categories.
---

# Show enrichment content for selected products or categories

Use an enrichment document to show supporting content only for selected products or categories, rather than adding the same content to every page.

## Before you begin

- Ask your developer to complete [Enrichment configuration](../developers/configuration/enrichment.md).
- Open your project's `enrichment` folder and identify a working example, such as `product-banner`.
- Choose the product SKUs or category identifiers you want to match. Your developer can confirm which values your project's enrichment configuration accepts.

<InlineAlert slots="heading, text1" variant="info" />

### Note

Enrichment matching depends on your project's configuration. Use the [Enrichment metadata reference](../authors/customization/enrichment.md#enrichment-metadata-structure) and a working document as your guide; do not assume a new metadata property will work without developer setup.

## Create matching enrichment content

1. Duplicate the working document in the `enrichment` folder and give the copy a name for your content.
2. Replace the example content with your own headings, text, images, or supported blocks.
3. Update the document's matching metadata with your chosen product SKUs or category identifiers. Retain the placement and other properties required by your project's configuration.
4. Preview and publish the enrichment document using your project's authoring tools.
5. Preview a matching product or category page and confirm that the content appears above or below the Commerce block as configured.
6. Check a page that should not match and confirm that it does not show this content.

## Check the result

Open the matching and nonmatching pages on the published storefront. If the content does not appear as expected, use the [Enrichment troubleshooting guidance](../authors/customization/enrichment.md#troubleshooting) with your developer to check metadata, indexing, and configuration.

To show the same content on every product page using the shared template, follow [Add supporting content to product pages](./add-supporting-content-to-product-pages.md).
