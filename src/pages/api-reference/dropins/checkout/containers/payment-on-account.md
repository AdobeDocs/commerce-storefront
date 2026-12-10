---
title: PaymentOnAccount Container
description: Learn about the PaymentOnAccount container in the Checkout drop-in.
---

# PaymentOnAccount Container

## Configuration

The `PaymentOnAccount` container provides the following configuration options:

| Parameter                 | Type       | Req? | Description                                              |
| ------------------------- | ---------- | ---- | -------------------------------------------------------- |
| `initialReferenceNumber`  | `string`   | No   |                                                          |
| `onReferenceNumberChange` | `function` | No   | Callback function triggered when reference number change |
| `onReferenceNumberBlur`   | `function` | No   | Callback function triggered when reference number blur   |

## Slots

This container does not expose any customizable slots.

## Usage

The following example demonstrates how to use the `PaymentOnAccount` container:

```js
import { render as provider } from '@dropins/storefront-checkout/render.js';
import { PaymentOnAccount } from '@dropins/storefront-checkout/containers/PaymentOnAccount.js';

await provider.render(PaymentOnAccount, {
  initialReferenceNumber: "example",
  onReferenceNumberChange: onReferenceNumberChange,
  onReferenceNumberBlur: onReferenceNumberBlur,
})(block);
```
