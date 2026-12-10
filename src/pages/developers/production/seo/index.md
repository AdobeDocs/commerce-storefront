---
title: SEO overview
description: Learn how Edge Delivery Services SEO and Adobe Commerce storefront
  metadata work together, plus where to find indexing and metadata guidance.
---

# SEO overview

Search optimization on this storefront depends on two coordinated layers: how Edge Delivery Services serves HTML to crawlers, and how your Commerce catalog URLs and metadata stay consistent across stores.

## Two layers to coordinate

The first layer is the Edge Delivery Services platform, which renders and serves HTML. The second is your Commerce catalog, which supplies the URLs and metadata layered on top.

### Edge Delivery Services (platform)

Edge Delivery Services (EDS) shapes the first HTML response delivered to crawlers. Document-based pages usually ship most of their text in that payload, while many catalog product detail pages (PDPs) load details later for performance unless you publish server-side metadata or use prerender. Because search engines and large language model (LLM) crawlers might not fully render every page, Adobe publishes shared SEO and GEO guidance on [AEM.live](https://www.aem.live/docs/seo-geo) to keep content discoverable.

[SEO and GEO best practices on AEM.live](https://www.aem.live/docs/seo-geo)

How EDS treats canonical content, server rendering versus rendering in the browser, sitemaps, robots rules, structured data, and how performance ties to discoverability. Read this alongside your Commerce configuration.

### Adobe Commerce storefront (catalog)

Your Commerce layer adds URL patterns, canonical choices, structured metadata, and [multi-store rules](../../configuration/multistore-setup.md) on top of those EDS defaults. Document-based routes and catalog routes behave differently, so search crawlers and social previews can treat thin or duplicate first HTML as low-value unless [SEO indexing](./indexing.md) and [SEO metadata](./metadata.md) remain consistent. In particular, SKUs, configurable products, and store-specific URLs all influence which URL wins and what appears in that first response.

The [SEO indexing](./indexing.md) and [SEO metadata](./metadata.md) pages spell out storefront-specific checks. They extend the platform baseline on [AEM.live](https://www.aem.live/docs/seo-geo).

### Keep both layers aligned

Use the same information in the platform response and the catalog: one clear URL per indexable product context, matching metadata, and enough useful text in the first HTML.

- Match Edge Delivery Services expectations for sitemaps, robots, performance, and primary content in the first HTML. Treat [SEO and GEO best practices on AEM.live](https://www.aem.live/docs/seo-geo) as the baseline for your mix of document-based and catalog routes.
- Implement URL rules, canonicals, `hreflang`, and store-specific crawling behavior from [SEO indexing](./indexing.md) so the URLs you publish are the URLs you want indexed.
- Publish titles, descriptions, and structured data for catalog pages from [SEO metadata](./metadata.md) so those fields line up with the URLs above.
- Before go-live, verify with [Launch checklist — SEO and indexing](../../launch-checklist.md#seo-and-indexing). If validators or feeds still see thin PDP HTML, use [AEM Commerce Prerender](./aem-prerender.md).

## Related links in this documentation

Use these pages when you implement indexing, metadata, launch checks, or prerender for your storefront:

- [SEO indexing](./indexing.md) — canonical URLs, product URL format, redirects, `hreflang`, and multi-store considerations.
- [SEO metadata](./metadata.md) — titles, descriptions, structured data, and PDP metadata workflows.
- [Sitemaps](./sitemaps.md) — sitemap configuration for catalog pages, prerender integration, and multi-store `hreflang`.
- [Platform limits](./platform-limits.md) — URL naming rules, index size caps, and redirect limits for Edge Delivery Services that affect Commerce storefronts.
- [SSR and crawlability](./ssr-and-crawlability.md) — use Google Search Console crawl-demand data, not SKU count, to decide which pages need server-side rendering.
- [Launch checklist — SEO and indexing](../../launch-checklist.md#seo-and-indexing) — tasks to verify before go-live.
- [AEM Commerce Prerender](./aem-prerender.md) — server-rendered HTML when catalog pages rely on client-side data.

<InlineAlert slots="heading, text1" variant="info" />

### If validators show empty PDP HTML

Start with [SEO metadata](./metadata.md) and [URL format of catalog pages](./indexing.md#url-format-of-catalog-pages). If you still need full product markup in the initial HTML for crawlers, configure [AEM Commerce Prerender](./aem-prerender.md).
