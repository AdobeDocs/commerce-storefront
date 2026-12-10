---
title: Quick Order Quick Start
description: Quick reference and getting started guide for the Quick Order B2B drop-in.
---

# Quick Order Quick Start

Enable bulk ordering by SKU, search, and CSV upload in your B2B storefront with the Quick Order drop-in for Adobe Storefront. This drop-in provides fast product ordering and Grid Ordering for configurable products.

## Block DOM skeleton

The block creates the container divs, then runs `provider.render` into them. Use these class names when building your block or matching the boilerplate:

- `.quick-order-title` — Page title (optional; boilerplate uses Header component).
- `.quick-order-main-container` — Wrapper for the two-column layout.
- `.quick-order-items-container` — Target for QuickOrderItems.
- `.quick-order-right-side` — Wrapper for the right column.
- `.quick-order-multiple-sku-container` — Target for QuickOrderMultipleSku.
- `.quick-order-csv-upload-container` — Target for QuickOrderCsvUpload.

## Quick example

The [commerce-b2b-quick-order block](https://github.com/hlxsites/aem-boilerplate-commerce/blob/b2b/blocks/commerce-b2b-quick-order/commerce-b2b-quick-order.js) in the Commerce boilerplate uses this pattern for the Quick Order page with all three containers:

```js
// 1. Import initializers (Quick Order + dependencies: cart, PDP, search)
import '../../scripts/initializers/quick-order.js';
import '../../scripts/initializers/cart.js';
import '../../scripts/initializers/pdp.js';
import '../../scripts/initializers/search.js';

// 2. Import containers, provider, APIs, and commerce helpers
import { render as quickOrderProvider } from '@dropins/storefront-quick-order/render.js';
import QuickOrderItems from '@dropins/storefront-quick-order/containers/QuickOrderItems.js';
import QuickOrderMultipleSku from '@dropins/storefront-quick-order/containers/QuickOrderMultipleSku.js';
import QuickOrderCsvUpload from '@dropins/storefront-quick-order/containers/QuickOrderCsvUpload.js';
import * as pdpApi from '@dropins/storefront-pdp/api.js';
import * as searchApi from '@dropins/storefront-product-discovery/api.js';
import * as cartApi from '@dropins/storefront-cart/api.js';
import { rootLink } from '../../scripts/commerce.js';

// 3. Render in your block (for example, commerce-b2b-quick-order)
export default async function decorate(block) {
  const itemsContainer = block.querySelector('.quick-order-items-container');
  const multipleSkuContainer = block.querySelector('.quick-order-multiple-sku-container');
  const csvUploadContainer = block.querySelector('.quick-order-csv-upload-container');

  quickOrderProvider.render(QuickOrderItems, {
    getProductsData: pdpApi.getProductsData,
    productsSearch: searchApi.search,
    searchFilter: [
      { attribute: 'categoryPath', eq: '' },
      { attribute: 'visibility', in: ['Search', 'Catalog, Search'] },
    ],
    handleAddToCart: async (values) => {
      if (!values.length) return;
      try {
        await cartApi.addProductsToCart(values);
        window.location.href = rootLink('/cart');
      } catch (error) {
        return error.message || 'Failed to add products to cart.';
      }
    },
    slots: { ProductPrice: (ctx) => { /* ... */ }, ProductOptions: (ctx) => { /* ... */ } },
  })(itemsContainer);

  quickOrderProvider.render(QuickOrderMultipleSku, { className: 'quick-order-multiple-sku' })(multipleSkuContainer);
  quickOrderProvider.render(QuickOrderCsvUpload, { className: 'quick-order-csv-upload' })(csvUploadContainer);
}
```

**New to drop-ins?** See [Connect a drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/quick-start/) for step-by-step instructions.

## Quick reference

**Import paths:**

- Initializer: `import '../../scripts/initializers/quick-order.js'`
- Containers: `import ContainerName from '@dropins/storefront-quick-order/containers/ContainerName.js'`
- Provider: `import { render } from '@dropins/storefront-quick-order/render.js'`

**Package:** `@dropins/storefront-quick-order`

**Example containers:** `QuickOrderCsvUpload`, `QuickOrderItems`, `QuickOrderMultipleSku`

## Learn more

- [Containers](./containers/index.md) — Available UI components and configuration options
- [Initialization](./initialization.md) — Configure initializer and language definitions
- [Events](./events.md) — Event-driven coordination between containers
- [Slots](./slots.md) — Extend containers with custom content
- [Dictionary](./dictionary.md) — i18n keys and customization
- [Styles](./styles.md) — CSS classes and styling
