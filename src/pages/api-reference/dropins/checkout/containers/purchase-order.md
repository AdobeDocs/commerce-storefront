---
title: PurchaseOrder Container
description: Learn about the PurchaseOrder container in the Checkout drop-in.
---

# PurchaseOrder Container

## Configuration

The `PurchaseOrder` container provides the following configuration options:

| Parameter                 | Type       | Req? | Description                                              |
| ------------------------- | ---------- | ---- | -------------------------------------------------------- |
| `initialReferenceNumber`  | `string`   | No   |                                                          |
| `onReferenceNumberChange` | `function` | No   | Callback function triggered when reference number change |
| `onReferenceNumberBlur`   | `function` | No   | Callback function triggered when reference number blur   |

## Slots

This container does not expose any customizable slots.

## Usage

The following example demonstrates how to use the `PurchaseOrder` container:

```js
import { render as provider } from '@dropins/storefront-checkout/render.js';
import { PurchaseOrder } from '@dropins/storefront-checkout/containers/PurchaseOrder.js';

await provider.render(PurchaseOrder, {
  initialReferenceNumber: "example",
  onReferenceNumberChange: onReferenceNumberChange,
  onReferenceNumberBlur: onReferenceNumberBlur,
})(block);
```
