---
title: Commerce Picker configuration
description: Set the root category ID in config.json so the Commerce Picker
  extension browses the correct part of your catalog.
---

# Commerce Picker configuration

Before a content author can use the [Commerce Picker](../../authors/getting-started/visual-editing/commerce-picker.md) extension in Document Authoring, set the root category ID in your project's `config.json` file. The [`plugins.picker.rootCategory`](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#plugins) setting determines which category the picker uses as its initial point when browsing products.

1. In Adobe Commerce Admin, go to **Catalog** > **Categories** and select the category you want the picker to use as its starting point.

   The category ID appears in parentheses after the category name at the top of the page. See [Create categories](https://experienceleague.adobe.com/en/docs/commerce-admin/catalog/categories/create/category-create) for more on locating category IDs.

2. Set that ID under `"plugins.picker.rootCategory"` in your project's `config.json` file. Refer to the [demo configuration](https://main--aem-boilerplate-commerce--hlxsites.aem.live/config.json) for an example.

Once `config.json` is set, provide the storefront to your content author to finish [installing the Commerce Picker](../../authors/getting-started/visual-editing/commerce-picker.md#installing-the-commerce-picker).
