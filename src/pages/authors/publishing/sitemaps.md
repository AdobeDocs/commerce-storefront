---
title: Sitemaps
description: Learn how Edge Delivery Services generates sitemaps for your
  storefront, how to submit them to Google Search Console, and when to involve a
  developer.
---

# Sitemaps

Edge Delivery Services automatically generates a sitemap at `/sitemap.xml` when you publish content, so no extra setup is required.

## What gets included automatically

Every page you publish appears in the sitemap, including marketing pages, landing pages, authored category pages, and other document-based content.

Product pages are excluded by default. If your developer has configured [AEM Commerce prerender](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/aem-prerender/), it publishes each product page and updates the sitemap automatically. Otherwise, ask your developer to include them.

## Submit your sitemap to Google Search Console

Follow [Submit a storefront sitemap to Google Search Console](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/submit-storefront-sitemap/) to submit the confirmed production sitemap URL and check its processing status. Submission does not guarantee crawling or indexing within a particular time.

<InlineAlert slots="heading, text1" variant="info" />

### Multiple sitemaps

Large catalogs or multi-language sites can have more than one sitemap file. Ask your developer to give you the complete list of sitemap URLs, then submit each one to Google Search Console.

## When to involve a developer

For most storefronts, the automatic sitemap is enough. Contact your developer if any of the following apply:

- Your site supports multiple languages and search engines are indexing the wrong locale.
- Your catalog has grown large enough that a single sitemap file cannot hold all product URLs. See [File and content limits](./file-limits.md) for the per-file limits.
- You need custom configuration such as `hreflang` tags for a [multi-store setup](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/multistore-setup/).

If you restructured your URLs, set up [Redirects](./redirects.md) to preserve SEO value from the old paths.

See [Sitemaps on AEM.live](https://www.aem.live/developer/sitemap).
