---
title: Publish an add-to-cart event
description: Publish an add-to-cart Adobe Client Data Layer (ACDL) event from a
  custom add-to-cart interaction that doesn't use the Cart drop-in.
---

# Publish an add-to-cart event

An `add-to-cart` event lets your analytics tools track when a shopper adds a product to the cart from a custom interaction that doesn't use the Cart drop-in. This how-to shows you how to publish that event, building on the shared helper script from [Instrument analytics events without drop-ins](./instrument-analytics-events.md).

<InlineAlert slots="heading, text1" variant="info" />

### Note

This example doesn't depend on [Instrument analytics product page view event](./instrument-product-page-view-event.md). Instrument only the events your custom implementation needs.

## What you'll edit or create

- Edit the product details block — `blocks/product-details/product-details.js`
- Create the `setShoppingCartContext()` function
- Create the `publishAddToCartEvent()` function
- Edit the `add-to-cart` event

## What you'll build

By the end of this how-to, you'll have:

- An `add-to-cart` event pushed to `window.adobeDataLayer` by a `publishAddToCartEvent` function you add to `blocks/product-details/product-details.js`.
- A `shoppingCartContext` entry set by `setShoppingCartContext` with the full updated cart, built on the shared `setContext` and `pushEvent` primitives from `scripts/acdlHelper.js`.

## Prerequisites

- Completed [Instrument analytics events without drop-ins](./instrument-analytics-events.md), so `scripts/acdlHelper.js` exists in your project
- A custom add-to-cart interaction that doesn't use the Cart drop-in

### Define the cart context and publish function

**Suggested file:** `blocks/product-details/product-details.js` *(the appropriate location depends on your project's structure)*

Because this event is specific to the cart, `setShoppingCartContext` and `publishAddToCartEvent` are defined here rather than in the shared `scripts/acdlHelper.js` — this file only imports the low-level `setContext` and `pushEvent` primitives it actually needs.

Call `publishAddToCartEvent` after a successful response from your add-to-cart API, passing the full updated cart — not just the item that was added:

**blocks/product-details/product-details.js**

```js
import { setContext, pushEvent } from '../../scripts/acdlHelper.js';

const SHOPPING_CART_CONTEXT = 'shoppingCartContext';
const ADD_TO_CART = 'add-to-cart';

/**
 * Sets the shopping cart context in the Adobe Client Data Layer (ACDL).
 *
 * @param {Array<{
 *   id: string,                  - Unique cart line item identifier
 *   quantity: number,            - Quantity in cart (min 1)
 *   prices: {
 *     price: {
 *       value: number,           - Numeric price value
 *       currency?: string,       - ISO 4217 currency code
 *     }
 *   },
 *   product: {
 *     productId: number,         - Numeric product ID
 *     name: string,              - Product display name
 *     sku: string,               - Product SKU
 *     topLevelSku: string,       - Parent/base product SKU
 *     mainImageUrl?: string|null
 *   },
 * }>} items - Line items currently in the cart
 *
 * @param {{
 *   id?: string|null,            - Cart identifier
 *   totalQuantity?: number,      - Total item quantity (derived from items if omitted)
 *   prices?: {
 *     subtotalExcludingTax?: { value: number, currency?: string },
 *     subtotalIncludingTax?: { value: number, currency?: string }
 *   },
 *   possibleOnepageCheckout?: boolean,
 *   giftMessageSelected?: boolean,
 *   giftWrappingSelected?: boolean,
 *   source?: string,             - UI component or page that triggered the cart action
 * }} [cartDetails={}] - Cart-level metadata
 */
function setShoppingCartContext(items, cartDetails = {}) {
  if (!Array.isArray(items)) {
    throw new TypeError('items must be an array');
  }

  for (const [index, item] of items.entries()) {
    const missingFields = ['id', 'prices', 'product', 'quantity']
      .filter((field) => item[field] === undefined);
    if (missingFields.length) {
      throw new Error(`Cart item [${index}] is missing required fields: ${missingFields.join(', ')}`);
    }
    if (item.quantity < 1) {
      throw new Error(`Cart item [${index}]: quantity must be at least 1`);
    }

    const missingProductFields = ['productId', 'name', 'sku'].filter((field) => item.product[field] === undefined);
    if (missingProductFields.length) {
      throw new Error(`Cart item [${index}].product is missing required fields: ${missingProductFields.join(', ')}`);
    }
  }

  const totalQuantity = cartDetails.totalQuantity ?? items.reduce((sum, item) => sum + item.quantity, 0);

  setContext(SHOPPING_CART_CONTEXT, {
    ...cartDetails,
    totalQuantity,
    items,
  });
}

function publishAddToCartEvent(items, cartDetails = {}) {
  setShoppingCartContext(items, cartDetails);
  pushEvent(ADD_TO_CART);
}

const sampleCartItem = {
  id: 'SNK-001-WHT-cart-1',
  quantity: 1,
  prices: {
    price: { value: 129.99, currency: 'USD' },
  },
  product: {
    productId: 1001,
    name: 'Classic Leather Sneaker',
    sku: 'SNK-001-WHT',
    topLevelSku: 'SNK-001-WHT',
    mainImageUrl: 'https://example.com/images/snk-001-wht.jpg',
  },
};

// Called on button click — in production this fires after your add-to-cart API responds
publishAddToCartEvent([sampleCartItem]);
```

<InlineAlert slots="heading, text1" variant="info" />

### Note

The second argument to `publishAddToCartEvent` is an optional `cartDetails` object for cart-level metadata (cart ID, subtotals, gift options, and so on). See the `setShoppingCartContext` JSDoc above for the full field reference.

### Test the event

1. Open your browser's developer tools and check the Console tab.
2. Confirm `window.adobeDataLayer` exists and contains a `shoppingCartContext` entry and an `add-to-cart` event.
3. If Adobe Experience Platform (AEP) forwarding is configured, use the AEP Debugger Events view to confirm the event arrives — see [Analytics instrumentation](../developers/production/instrumentation.md#manual-testing-steps).

## Summary

In this how-to, you learned how to publish an `add-to-cart` event with the full updated cart from a custom add-to-cart interaction.

- Continue with [Instrument analytics product page view event](./instrument-product-page-view-event.md) if you haven't instrumented it yet
- See the [Analytics events reference](../developers/dropins/analytics-events.md) for the full list of events and the contexts each one sets
