---
title: Cart Quick Start
description: Quick reference and getting started guide for the Cart drop-in.
---

# Cart Quick Start

The Cart drop-in is one of the most commonly used components in the Commerce boilerplate. It provides a complete shopping cart experience with features like product management, coupon codes, gift cards, and shipping estimates.

## Quick example

The Cart drop-in is included in the [Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce). This example shows the basic pattern:

```js
// 1. Import initializer (handles all setup)
import '../../scripts/initializers/cart.js';

// 2. Import the container you need
import CartSummaryGrid from '@dropins/storefront-cart/containers/CartSummaryGrid.js';

// 3. Import the provider
import { render as provider } from '@dropins/storefront-cart/render.js';

// 4. Render in your block
export default async function decorate(block) {
  await provider.render(CartSummaryGrid, {
    // Configuration options - see Containers page
  })(block);
}
```

**New to drop-ins?** See the [Connect a drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/quick-start/) guide for complete step-by-step instructions.

## Quick reference

**Import paths:**

- Initializer: `import '../../scripts/initializers/cart.js'`
- Containers: `import ContainerName from '@dropins/storefront-cart/containers/ContainerName.js'`
- Provider: `import { render } from '@dropins/storefront-cart/render.js'`

**Package:** `@dropins/storefront-cart`

**Example container:** `CartSummaryGrid`

## Learn more

- [Containers](./containers/index.md) - Available UI components and configuration options
- [Initialization](./initialization.md) - Customize initializer settings and data models
- [Functions](./functions.md) - Control drop-in behavior programmatically
- [Events](./events.md) - Listen to and respond to drop-in state changes
- [Slots](./slots.md) - Extend containers with custom content
