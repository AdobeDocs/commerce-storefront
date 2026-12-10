---
title: Performance best practices
description: Align your Commerce storefront with Adobe Edge Delivery performance
  guidance (Keeping it 100), with boilerplate-specific file locations and links
  to storefront docs.
---

# Performance best practices

If your storefront feels slow or your mobile scores look low, tune `consented.js`, CSS load order, and `head.html` to match the Edge Delivery Services eager, lazy, and delayed loading patterns.

[Start with Keeping it 100 on AEM.live](https://www.aem.live/developer/keeping-it-100)

The canonical Keeping it 100 page covers eager, lazy, and delayed loading, Largest Contentful Paint (LCP), fonts, and mistakes such as overusing `preload` and early hints. Read it before you edit `head.html` or split CSS.

## Run Lighthouse audits

PageSpeed Insights runs Lighthouse on Google's hardware instead of on your computer, so you can compare one test run to the next more fairly than if you only tested locally. It reports Web Vitals, Google's standard scores for how fast and stable the page feels. The fix list follows Google's performance guidance. When you change load order or assets, compare those suggestions with [Keeping it 100](https://www.aem.live/developer/keeping-it-100) so resource hints, fonts, and load phases still match what Edge Delivery Services expects.

[PageSpeed Insights](https://pagespeed.web.dev/)

Enter your storefront production URL (typically `*.aem.live`) for accurate results. That hostname sits on CDNs close to your customers, on the edge.

### Step-by-step

The following steps run a PageSpeed Insights audit on a URL you choose.

1. Go to the [PageSpeed Insights website](https://pagespeed.web.dev/).

2. Paste your storefront URL into the PageSpeed Insights input field.

3. If you use the default `main` branch pattern on Edge Delivery, typical preview and production hosts look like this (replace `{repo}` and `{owner}` with your GitHub repository name and owner):
   - Preview: `https://main--{repo}--{owner}.aem.page/`
   - Production: `https://main--{repo}--{owner}.aem.live/`

4. Click the **Analyze** button to run the audit.

5. You'll see full Web Vitals reports for mobile and desktop. Scores are often high on tuned Edge Delivery storefronts, but they vary with page content, third-party scripts, and test conditions, so treat the report as a snapshot, not a guarantee of 100 on every run.

## Performance in the Commerce boilerplate

### Delayed phase

[Keeping it 100](https://www.aem.live/developer/keeping-it-100) describes a delayed phase for third-party tags and assets that are not needed for the initial render. Load consent-dependent marketing tools, extended analytics, chat, and similar scripts through `consented.js`. Connect the consent management platform (CMP) to the consent check so it can confirm consent before those scripts load.

In the Commerce boilerplate, consent-dependent analytics load from [scripts/consented.js](https://github.com/hlxsites/aem-boilerplate-commerce/blob/main/scripts/consented.js). The delayed phase runs [scripts/consent-check.js](https://github.com/hlxsites/aem-boilerplate-commerce/blob/main/scripts/consent-check.js) first. This placeholder loads `consented.js` only when its query-parameter check grants consent. Keep this work out of the eager loading phase. For Adobe Experience Platform and related patterns, see [Adobe Experience Platform Analytics](./adobe-experience-platform.md).

The placeholder is not a production CMP, and it accepts the query parameter on any hostname. Connect the merchant's CMP before launch. See [Consent and CMP integration](./consent.md) for help migrating customized `delayed.js` code. If the CMP UI must appear early, load it in an earlier phase while keeping consent-dependent tracking out of the eager phase.

### Eager versus lazy styles

[Keeping it 100](https://www.aem.live/developer/keeping-it-100) treats styles in two phases so LCP stays predictable.

#### Eager phase

The eager phase covers the markup, CSS, and JavaScript that must load first so the main content can appear quickly and your LCP score can settle. Stay within the network and payload limits that [Performance guidance](https://www.aem.live/developer/keeping-it-100) describes.

<InlineAlert slots="heading, text1" variant="warning" />

### Preload and early hints

Too many `preload` tags, early hints, and `preconnect` entries can steal bandwidth from what the visitor needs first and hurt mobile LCP. [Keeping it 100](https://www.aem.live/developer/keeping-it-100) explains how to stay inside safe limits instead of adding every hint you can think of.

#### Lazy phase

The lazy phase is for styles (and related assets) that can load after the main content and LCP finish so they do not slow the first screen.

In the Commerce boilerplate, eager, site-wide tokens and styles usually start in [styles/styles.css](https://github.com/hlxsites/aem-boilerplate-commerce/blob/main/styles/styles.css). For deferred styles (for example, `lazy-styles.css`), use the folder-and-import patterns in [Branding and styles](../dropins/styling/branding.md) instead of merging them into the eager file.

After your split matches that guidance, align `head.html` and load order with [Performance guidance](https://www.aem.live/developer/keeping-it-100) so you are not maintaining a second rule set. It also explains why preloading every web font often causes unintended results. Keep the boilerplate font fallbacks. Do this only if you have a clear measurement that indicates you need to change them.

### Load hidden UI on demand

Do not load the scripts, fragments, and styles for UI that shoppers never need.

Treat any UI that stays hidden until the shopper interacts with it as lazy: load what it needs only on the interaction that reveals it, such as a click or tap.

The Mini Cart panel is a good example. Most shoppers never open it, so the scripts, fragment, and styles it needs do not load until they do. Load the fragment on the click that opens the panel, and update the item-count badge (the piece shoppers always see) directly from event data.

The same rule applies to any drop-in container, fragment, or block that defaults to hidden, such as the header search button. Request what it needs when the shopper's action reveals it, not on every page load. It stays visible on every page, but the Product Discovery drop-in that powers search results and autocomplete loads only when the shopper opens it.

Edge Delivery Services caps requests from one shopper to 200 per second for each `aem.page` or `aem.live` host name. See [Delivery rate limits](./seo/platform-limits.md#delivery-rate-limits). Loading hidden UI eagerly adds to that count on every page load, even for shoppers who never see it. It also forces the browser to paint that UI before it's needed, which can slow LCP. One eager panel has a small impact on its own, but the performance impact increases as you add more blocks and logic to the storefront.

Seeing `429` errors? To find the cause and fix it, see [Too many requests (429 errors)](./troubleshooting/too-many-requests.md).

Once you've tuned these areas, run [Lighthouse audits](#run-lighthouse-audits) for a fresh readout, and revisit [Performance and monitoring](../launch-checklist.md#performance-and-monitoring) on the launch checklist before you ship.

<InlineAlert slots="heading, text1" variant="info" />

### Related storefront docs

For tips on catalog pages (images, APIs, loading order), see the [FAQ](./troubleshooting/faq.md#how-can-i-improve-the-performance-of-my-catalog-pages).
