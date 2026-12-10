---
title: Submit a storefront sitemap to Google Search Console
description: Submit your published storefront sitemap to Google Search Console
  and check whether Google can fetch and process it.
---

# Submit a storefront sitemap to Google Search Console

Tell Google where to find your storefront's sitemap, then check whether it can read the file. A sitemap lists page URLs for search engines to discover.

## Before you begin

- Your storefront must be published on its production domain.
- You need owner permissions for the correct property in [Google Search Console](https://search.google.com/search-console).
- Confirm your sitemap URL with your developer. It is usually `/sitemap.xml` on the production domain. For coverage and additional files, see [Sitemaps](../authors/publishing/sitemaps.md).

## Submit the sitemap

1. Open the confirmed production sitemap URL in a browser and check that it returns an XML sitemap without requiring a login.
2. Open Google Search Console and select the property for that production domain.
3. Open **Sitemaps** and enter the confirmed sitemap URL under **Add a new sitemap**. If the field already shows your site's URL prefix, enter the remaining path.
4. Select **Submit**.
5. Open the submitted sitemap's row and check its status. If it is not **Success**, review the reported error with your developer.
6. Repeat the submission for any additional sitemap URLs your developer provided.

## Check the result

The sitemap report should show that Google successfully fetched and processed the file. Check the page-indexing report separately to see which pages have been indexed.

<InlineAlert slots="heading, text1" variant="info" />

### Note

Successful submission does not guarantee that Google will crawl or index every listed URL, or do so within a particular time. Check Search Console periodically for processing and indexing errors.

For permissions, status meanings, and troubleshooting, see [Google's Sitemaps report documentation](https://support.google.com/webmasters/answer/7451001?hl=en).
