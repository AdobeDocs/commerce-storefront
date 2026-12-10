---
title: Edge Delivery Services limits
description: Understand which Edge Delivery Services platform limits affect
  Commerce storefronts, including delivery rate limits, URL naming, index size,
  sitemap file size, and redirect counts.
---

# Edge Delivery Services limits

Edge Delivery Services enforces limits on delivery rate, URL format, index size, sitemap file size, and redirect count.

## Delivery rate limits

Edge Delivery Services caps requests from one shopper to 200 per second for each `aem.page` (preview) or `aem.live` (production) host name. Requests beyond that limit get a `429` response instead of the page or asset. See [Rate limits on AEM.live](https://www.aem.live/docs/limits#rate-limits-number-of-requests-from-single-ip-address-per-time).

A single page load rarely reaches this limit on its own. A storefront can get close, though, if it loads scripts, fragments, or styles for hidden UI, such as a panel or container the shopper hasn't opened yet. See [Load hidden UI on demand](../performance.md#load-hidden-ui-on-demand) for ways to reduce the request count in your own code.

Seeing `429` errors? See [Too many requests (429 errors)](../troubleshooting/too-many-requests.md) to find the cause and fix it.

## Document naming and URL format

URLs in Edge Delivery Services can contain only lowercase letters (`a-z`), numbers (`0-9`), and hyphens (`-`). Unsupported characters are replaced with hyphens, and leading or trailing hyphens are stripped. The full file path cannot exceed 900 characters.

For Commerce storefronts, this means:

- Product SKUs in URLs must be lowercase. The Commerce boilerplate enforces this automatically in the `getProductLink()` function.
- If you are migrating from a platform that used uppercase or special-character SKUs in URLs, add redirects from the old paths to the new lowercase ones. See [Redirects](./indexing.md#redirects) for setup instructions.

If your existing URLs contain unsupported characters, add a CDN rewrite rule to normalize them before they reach the origin. See [CDN configuration](../../configuration/content-delivery-network.md).

<InlineAlert slots="heading, text1" variant="info" />

### Lowercase SKU enforcement

Switching to lowercase SKUs on a live site changes URLs, which affects indexing. Plan the transition to lowercase before launch.

## Indexing and sitemap size

Index and sitemap files are subject to page count, URL count, and file size limits. See [Sitemap limits on AEM.live](https://www.aem.live/docs/limits#sitemap-limits).

For large catalogs, a single sitemap might not be sufficient. In that case, create multiple query indexes and corresponding sitemap files. Add all sitemap files to `sitemap-index.xml`, and reference each sitemap URL in `robots.txt`.

If you use [AEM Commerce prerender](./aem-prerender.md) for a large catalog, split your sitemap into multiple files before enabling prerender to avoid exceeding the per-file limit.

See [Sitemaps](./sitemaps.md) for configuration steps.

## Redirects

The redirect sheet has a maximum number of entries. If you have many URL changes, import redirects in phases. See [Redirect limits on AEM.live](https://www.aem.live/docs/limits#redirect-limits) for the limit.

See [SEO indexing — redirects](./indexing.md#redirects) for Commerce-specific guidance.

## File upload limits

Each file type you upload through [Document Authoring](https://da.live/) has a maximum size. These limits apply to content authors, not to storefront code or product data. Files that exceed the limit should be hosted on a CDN or third-party asset service and linked from your storefront pages.

For merchant guidance on when these limits apply, see [File and content limits](../../../authors/publishing/file-limits.md).

[Limits on AEM.live](https://www.aem.live/docs/limits)

Complete reference for delivery, content source, GitHub sync, and Admin API rate limits across Edge Delivery Services.
