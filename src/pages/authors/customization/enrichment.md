---
title: Enrichment
description: Add contextual content blocks above or below a commerce block, and
  tag enrichment content so it appears for the right products and categories.
---

# Enrichment

This topic introduces you to enrichment for product pages in your storefront. You will learn how to add content blocks above or below a commerce block (or any other block).

<InlineAlert slots="heading, text1" variant="info" />

### Note

Enrichment requires one-time backend setup. Ask your developer to complete [Enrichment configuration](../../developers/configuration/enrichment.md) before you author enrichment content.

<InlineAlert slots="heading, text1" variant="info" />

### AEM Live tools

Use [https://tools.aem.live](https://tools.aem.live/) in your browser to perform many common operations on Edge Delivery Services sites. For low-level or programmatic access to the Configuration Service or the [AEM Admin API](https://www.aem.live/docs/admin.html), refer to [config service setup](https://www.aem.live/docs/config-service-setup).

## Enrichment metadata structure

The enrichment system uses specific metadata tags in your enrichment content documents to determine when and where content appears. Based on the `query.yaml` configuration, the following metadata properties are supported:

| Metadata Tag          | Purpose                              | Example                           |
| --------------------- | ------------------------------------ | --------------------------------- |
| enrichment-products   | Comma-separated list of product SKUs | SKU-001, SKU-002, SKU-003         |
| enrichment-categories | Comma-separated list of category IDs | watches, electronics, accessories |
| enrichment-positions  | Comma-separated list of positions    | above, below, header, footer      |

### Example enrichment content metadata

When creating enrichment content, add these metadata tags to the document's frontmatter:

```yaml
---
title: "Special Watch Promotion"
enrichment-products: "WATCH-001, WATCH-002"
enrichment-categories: "watches, accessories"
enrichment-positions: "below"
---
```

<InlineAlert slots="heading, text1" variant="info" />

### Tip

The enrichment system will automatically match your content to products and categories based on these metadata values. Multiple values can be specified using comma-separated lists.

## Add content blocks

You can place ordinary content and supported blocks above or below the Commerce block in its document. Content added to the shared product-page template applies to every page using that template. Follow [Add supporting content to product pages](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/add-supporting-content-to-product-pages/) for the authoring steps.

![Product details document in Document Authoring with a recommendation content block placed below the commerce product block](../images/29babb0aa180-AddContent.png)

Add enrichment blocks

## Add enrichment blocks

Enrichment blocks select supporting content using product and category metadata. Follow [Show enrichment content for selected products or categories](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/show-enrichment-content/) to create a matching document and check where it appears.

![Document source showing an enrichment block table wrapped above and below a commerce block for conditional content placement](../images/1fdaf1c2db11-AddEnrichmentBlock.png)

Add enrichment blocks

## Troubleshooting

If enrichment functionality is not working as expected, follow these troubleshooting steps:

### Common issues and solutions

**Enrichments not appearing on product pages**

- **Check content structure**: Ensure enrichment content follows the correct document structure.
- **Content not published**: Use AEM Sidekick to preview and publish enrichment content.
- **Backend setup**: If content is published and still doesn't appear, ask your developer to check the [Enrichment configuration](../../developers/configuration/enrichment.md) troubleshooting steps.

**Enrichment content not displaying**

- **Metadata mismatch**: Ensure the `enrichment-products` and `enrichment-categories` metadata values match your actual product SKUs and category IDs.
- **Missing metadata**: Verify that enrichment content documents include the required metadata tags (`enrichment-products`, `enrichment-categories`, `enrichment-positions`).
- **Content not published**: Use AEM Sidekick to preview and publish enrichment content.
- **Document structure**: Verify that enrichment content follows the correct table structure.

If issues continue after checking these items, contact Adobe Commerce support with specific error messages from your browser console.

## Summary

In this topic, you learned how to enrich drop-in components by adding Edge Delivery Services content and enrichment blocks above and below commerce blocks (powered by drop-in components). You also learned how to troubleshoot common issues.
