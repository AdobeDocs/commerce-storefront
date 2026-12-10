---
title: Wishlist Quick Start
description: Quick reference and getting started guide for the Wishlist drop-in.
---

# Wishlist Quick Start

The Wishlist drop-in enables customers to save products for later purchase, manage multiple wishlists, and easily move items between wishlists and cart.

## Quick example

The Wishlist drop-in is included in the [Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce).

If your storefront uses the [Merchandising Services configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#merchandising-services-with-ccdm-context), put the `AC-*` catalog headers in `headers.cs` and the store view code in `headers.all`, and set `adobe-commerce-optimizer` to `true`. The storefront adds the shopper's authorization token to core requests.

This example shows the basic rendering pattern:

```js
// 1. Import initializer (handles all setup)
import '../../scripts/initializers/wishlist.js';

// 2. Import the container you need
import Wishlist from '@dropins/storefront-wishlist/containers/Wishlist.js';

// 3. Import the provider
import { render as provider } from '@dropins/storefront-wishlist/render.js';

// 4. Render in your block
export default async function decorate(block) {
  await provider.render(Wishlist, {
    // Configuration options - see Containers page
  })(block);
}
```

**New to drop-ins?** See the [Connect a drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/quick-start/) guide for complete step-by-step instructions.

## Quick reference

**Import paths:**

- Initializer: `import '../../scripts/initializers/wishlist.js'`
- Containers: `import ContainerName from '@dropins/storefront-wishlist/containers/ContainerName.js'`
- Provider: `import { render } from '@dropins/storefront-wishlist/render.js'`

**Package:** `@dropins/storefront-wishlist`

**Example container:** `Wishlist`

## Learn more

- [Containers](./containers/index.md) - Available UI components and configuration options
- [Initialization](./initialization.md) - Customize initializer settings and data models
- [Functions](./functions.md) - Control drop-in behavior programmatically
- [Events](./events.md) - Listen to and respond to drop-in state changes
- [Slots](./slots.md) - Extend containers with custom content
