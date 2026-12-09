---
title: Install the Commerce Picker
description: Learn how to install the Commerce Picker extension, which lets you
  select catalog items to insert into your content.
---

# Install the Commerce Picker

The Commerce Picker is an extension that lets you select products, categories, and product variants from your catalog and insert them into your content. It provides a visual interface for browsing and selecting commerce items in your authoring environment.

## Installing the Commerce Picker

<InlineAlert slots="heading, text1" variant="info" />

### Note

Site Creator automatically adds the Commerce Picker to the Library. If the picker is not listed, follow the manual installation steps below.

Add the Commerce Picker to your storefront configuration in Document Authoring.

1. **Access your storefront configuration**: Navigate to your storefront's configuration in Document Authoring by either:
   - Clicking the gear icon in the DA.live browser interface
   - Opening directly: `https://da.live/config#/<your-org>/<your-site>/`

2. **Navigate to the Library tab**: Click the **Library** tab in the configuration interface.

3. **Add the Commerce Picker configuration**: Add a new row with the following values:

   ![Commerce Picker Configuration](../../images/ceb2f60cd9a0-picker-config.png)

   Commerce Picker Configuration

   | Field          | Value                                                                                                                   |
   | -------------- | ----------------------------------------------------------------------------------------------------------------------- |
   | **Title**      | Commerce Picker                                                                                                         |
   | **Path**       | `https://main--aem-commerce-picker-dist--oneadobe.aem.page/dist/dist/document-authoring.html?configs-path=/config.json` |
   | **Experience** | fullsize-dialog                                                                                                         |
   | **Icon**       | `https://main--aem-boilerplate-commerce--hlxsites.aem.page/icons/cart.svg`                                              |

<InlineAlert slots="heading, text1" variant="info" />

### Configuration Path

If your configuration file is at a different path from `/config.json`, modify the URL query parameter in the Path field accordingly.

<InlineAlert slots="heading, text1" variant="info" />

### Note

Before the picker can browse your catalog, ask your developer to complete [Commerce Picker configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-picker/) (a one-time `config.json` edit).
