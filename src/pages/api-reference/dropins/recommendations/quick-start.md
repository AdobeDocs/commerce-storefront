---
title: Recommendations Quick Start
description: Quick reference and getting started guide for the Recommendations drop-in.
---

# Recommendations Quick Start

The Recommendations drop-in displays personalized product recommendations powered by Adobe Sensei, with support for various recommendation types and customizable display layouts.

## Quick example

The Recommendations drop-in is included in the [Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce).

If your storefront uses the [Merchandising Services configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#merchandising-services-with-ccdm-context), use `AC-*` catalog headers instead of the `Magento-*` headers used by Storefront Services, and set `adobe-commerce-optimizer` to `true`. The flag also lets recommendation requests include the current product's price.

This example shows the basic rendering pattern:

```js
// 1. Import initializer (handles all setup)
import '../../scripts/initializers/recommendations.js';

// 2. Import the container you need
import ProductList from '@dropins/storefront-recommendations/containers/ProductList.js';

// 3. Import the provider
import { render as provider } from '@dropins/storefront-recommendations/render.js';

// 4. Render in your block
export default async function decorate(block) {
  await provider.render(ProductList, {
    // Configuration options - see Containers page
  })(block);
}
```

**New to drop-ins?** See the [Connect a drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/quick-start/) guide for complete step-by-step instructions.

## Quick reference

**Import paths:**

- Initializer: `import '../../scripts/initializers/recommendations.js'`
- Containers: `import ContainerName from '@dropins/storefront-recommendations/containers/ContainerName.js'`
- Provider: `import { render } from '@dropins/storefront-recommendations/render.js'`

**Package:** `@dropins/storefront-recommendations`

**Example container:** `ProductList`

## Learn more

- [Containers](./containers/index.md) - Available UI components and configuration options
- [Initialization](./initialization.md) - Customize initializer settings and data models
- [Functions](./functions.md) - Control drop-in behavior programmatically
- [Events](./events.md) - Listen to and respond to drop-in state changes
- [Slots](./slots.md) - Extend containers with custom content
