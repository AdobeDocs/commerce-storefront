---
title: ProductGiftCardOptions Container
description: Learn about the ProductGiftCardOptions container in the Product
  Details drop-in.
---

# ProductGiftCardOptions Container

## Configuration

The `ProductGiftCardOptions` container provides the following configuration options:

| Parameter | Type     | Req? | Description |
| --------- | -------- | ---- | ----------- |
| `scope`   | `string` | No   |             |

## Slots

This container does not expose any customizable slots.

## Usage

The following example demonstrates how to use the `ProductGiftCardOptions` container:

```js
import { render as provider } from '@dropins/storefront-pdp/render.js';
import { ProductGiftCardOptions } from '@dropins/storefront-pdp/containers/ProductGiftCardOptions.js';

await provider.render(ProductGiftCardOptions, {
  scope: "example",
})(block);
```
