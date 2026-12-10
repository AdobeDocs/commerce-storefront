---
title: CreditCard Container
description: Learn about the CreditCard container in the Payment Services drop-in.
---

# CreditCard Container

The `CreditCard` container renders a form for entering credit card details during checkout.

## Configuration

The `CreditCard` container provides the following configuration options:

| Option              | Type     | Req? | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ------------------- | -------- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getCartId`         | function | No   | Returns a promise that resolves to the shopper’s cart ID. **Deprecated as of version 4.2.1:** The API function [submitCreditCard](../functions.md#submitcreditcard) reads the cart ID from the [cart/data](../../cart/events.md#cartdata-emits-and-listens) event instead of a callback. Make sure that event has fired at least once with the shopper's cart before calling `submitCreditCard()`.                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `creditCardFormRef` | object   | No   | Reference to the credit card form. Initially, `{ current: null }` should be passed. After rendering, the container sets `current` to the `validate: () => boolean` and `submit: () => Promise<void>` object, which parent containers can use to programmatically validate and submit the form. Any error during the payment flow propagates to `onError` and causes the promise returned by `submit()` to be rejected. **Deprecated as of version 4.2.1:** Validate and submit the credit card form using the [submitCreditCard](../functions.md#submitcreditcard) API function instead. There's no direct replacement for standalone validation: calling `submitCreditCard()` on an invalid form rejects with a `payment-services/credit-card-form-invalid` error and automatically focuses the first invalid field. |
| `onSuccess`         | function | No   | Called when the payment completes successfully. Receives `{ cartId: string }`. **Deprecated as of version 4.2.1:** Await the promise returned by the API function [submitCreditCard](../functions.md#submitcreditcard) instead. It resolves only when the payment flow finishes successfully, but it doesn't provide the cart ID like `onSuccess` does. Capture the cart ID from the latest [cart/data](../../cart/events.md#cartdata-emits-and-listens) event payload at the time you call `submitCreditCard()`. That's the cart the payment order is submitted for.                                                                                                                                                                                                                                                 |
| `onError`           | function | No   | Called when the payment flow fails or is aborted. Receives `{ name: string, message: string }`, containing localized, user-facing error details. These values can be translated using `PaymentServices.CreditCard.errors` [language definitions](../dictionary.md). **Deprecated as of version 4.2.1:** Await and catch the promise rejection from the API function [submitCreditCard](../functions.md#submitcreditcard) instead. Unlike `onError`, not every rejection is localized and user-facing: check that [error.localized](../functions.md#paymentserviceserror) is `true` before showing `error.name` or `error.message` to the shopper. Localized errors can still be translated using `PaymentServices.CreditCard.errors` [language definitions](../dictionary.md).                                        |

## Slots

This container exposes no customizable slots.

## Usage

The following example demonstrates how to render a credit card form and submit it using the [submitCreditCard](../functions.md#submitcreditcard) API function:

```js
import * as paymentsApi from '@dropins/storefront-payment-services/api.js';
import CreditCard from '@dropins/storefront-payment-services/containers/CreditCard.js';
import { render as PaymentServices } from '@dropins/storefront-payment-services/render.js';

const $content = document.createElement('div');
const $placeOrderButton = document.getElementById('place-order');

PaymentServices.render(CreditCard)($content);

$placeOrderButton.onclick = () => {
  paymentsApi.submitCreditCard()
    .then(() => {
      console.log('Credit card submitted successfully.');
    })
    .catch((error) => {
      if (error.code === 'payment-services/credit-card-form-invalid') {
        return;
      }
      console.error(error.code, error.message);
    });
};
```

## Card vaulting

The `CreditCard` container renders a "Save this card for future purchases" checkbox below the form fields when both of the following are true:

- The shopper is signed in.
- *Vault Enabled* is set to *Yes* in the [Payment Services configuration](https://experienceleague.adobe.com/en/docs/commerce/payment-services/configure/configure-admin#configuration-options-1) in the Commerce Admin.

![CreditCard form in checkout with the Save this card for future purchases checkbox below the card fields](../../../images/7b2dd531e0ee-vault-card-checkbox.png)

CreditCard form with the save-card checkbox

When checked, Payment Services saves the card when the shopper places the order. The shopper can then pay with the saved card on future orders. To display saved cards in checkout, use the [VaultedCreditCard](./vaulted-credit-card.md) container. For the checkout integration, see [Use vaulted cards in checkout](../../../../how-tos/vaulted-cards-in-checkout.md).
