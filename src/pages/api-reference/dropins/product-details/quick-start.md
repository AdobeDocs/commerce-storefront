---
title: Product Details Quick Start
description: Quick reference and getting started guide for the Product Details drop-in.
---

# Product Details Quick Start

The Product Details drop-in provides a comprehensive product display page with image galleries, pricing, options, swatches, and add-to-cart functionality for all product types.

<InlineAlert slots="heading, text1" variant="info" />

### Prerequisite: SKU and URL normalization

On AEM prerender storefronts, SKU and path normalization affects shopper actions. A product can appear in search, on the PLP, and on the PDP but still fail add-to-cart if the SKU or product URL does not follow documented lowercase and path conventions. Read [SEO indexing](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/seo/indexing/) and [AEM prerender](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/aem-prerender/) before you assume a product-type limitation.

## Quick example

The Product Details drop-in is included in the [Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce).

If your storefront uses the [Merchandising Services configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#merchandising-services-with-ccdm-context), use `AC-*` catalog headers instead of the `Magento-*` headers used by Storefront Services, and set `adobe-commerce-optimizer` to `true`.

This example shows the basic rendering pattern:

```js
// 1. Import initializer (handles all setup)
import '../../scripts/initializers/pdp.js';

// 2. Import the container you need
import ProductAttributes from '@dropins/storefront-pdp/containers/ProductAttributes.js';

// 3. Import the provider
import { render as provider } from '@dropins/storefront-pdp/render.js';

// 4. Render in your block
export default async function decorate(block) {
  await provider.render(ProductAttributes, {
    // Configuration options - see Containers page
  })(block);
}
```

**New to drop-ins?** See the [Connect a drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/quick-start/) guide for complete step-by-step instructions.

## Quick reference

**Import paths:**

- Initializer: `import '../../scripts/initializers/pdp.js'`
- Containers: `import ContainerName from '@dropins/storefront-pdp/containers/ContainerName.js'`
- Provider: `import { render } from '@dropins/storefront-pdp/render.js'`

**Package:** `@dropins/storefront-pdp`

**Example container:** `ProductAttributes`

## Learn more

- [Containers](./containers/index.md) - Available UI components and configuration options
- [Initialization](./initialization.md) - Customize initializer settings and data models
- [Functions](./functions.md) - Control drop-in behavior programmatically
- [Events](./events.md) - Listen to and respond to drop-in state changes
- [Slots](./slots.md) - Extend containers with custom content
