---
title: Enable Payment Services vaulted cards in checkout
description: Learn how to enable vaulted cards in the Commerce boilerplate's checkout page.
---

# Enable Payment Services vaulted cards in checkout

This how-to shows how to let shoppers vault a card during checkout and pay with it during a later purchase. Reusing a saved card requires modifying your `commerce-checkout` block.

## What you'll build

By the end of this how-to, you'll have updated the `commerce-checkout` block so that shoppers can check out using a card they've already saved.

### Pay with vaulted card

![Selecting a saved card during checkout](./images/2e413e8dd5ef-aps-checkout-use-vaulted-card.png)

### Pay with fresh card

![Saving a new card during checkout](./images/5c300b58feb3-aps-checkout-vault-new-card.png)

## Prerequisites

Before you begin, make sure you have:

- A working [Commerce storefront](../developers/getting-started/create-storefront.md) on Edge Delivery Services
- Familiarity with [customizing blocks](https://experienceleague.adobe.com/en/tools/commerce-storefront/blocks/customize-blocks/) in your code repository
- Completed the onboarding steps described in [Payment Services installation](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/payment-services/installation)
- [@dropins/storefront-checkout](https://www.npmjs.com/package/@dropins/storefront-checkout) at version [3.5.0](https://www.npmjs.com/package/@dropins/storefront-checkout/v/3.5.0) or higher in `package.json`
- [@dropins/storefront-payment-services](https://www.npmjs.com/package/@dropins/storefront-payment-services) at version [4.3.0](https://www.npmjs.com/package/@dropins/storefront-payment-services/v/4.3.0) or higher in `package.json`

## Step-by-step

The following steps describe how to update the `commerce-checkout` block so shoppers can pay with a vaulted card.

### Render vaulted card options

This step adds a `StoredMethods` slot to `renderPaymentMethods`, rendering each saved card as its own selectable option.

1. Navigate to the `blocks/commerce-checkout/containers.js` file and import the `VaultedCreditCard` container from the Payment Services drop-in.

   ```js
   import VaultedCreditCard from '@dropins/storefront-payment-services/containers/VaultedCreditCard.js';
   ```

2. In the same file, find the `PaymentMethods` container rendered in the `renderPaymentMethods` function.

   ```js
   CheckoutProvider.render(PaymentMethods, {
     slots: {
       Methods: {
         // ...your existing entries
       },
     },
   })
   ```

3. Add a `StoredMethods` slot as a sibling of `Methods`, which renders each saved card.

   ### Vaulted cards not showing up?

   If no saved cards appear after this step, check that "Vault Enabled" is set to Yes in the Payment Services configuration in Commerce Admin. See [Configuration Options](https://experienceleague.adobe.com/en/docs/commerce/payment-services/configure/configure-admin#configuration-options-1) for where to find it.

   ```js
   CheckoutProvider.render(PaymentMethods, {
     slots: {
       Methods: {
         // ...your existing entries
       },
       StoredMethods: {
         [PaymentMethodCode.VAULT]: {
           tokenCode: PaymentMethodCode.CREDIT_CARD,
           render: (ctx) => {
             const $vaultedCard = document.createElement('div');

             PaymentServices.render(VaultedCreditCard, {
               tokenDetails: ctx.details,
             })($vaultedCard);

             ctx.replaceHTML($vaultedCard);
           },
         },
       },
     },
   })
   ```

4. Remove the following entry from `Methods`, if you have one. `StoredMethods` already excludes registered codes from the live method list, making the explicit `enabled: false` now redundant.

   ```js
   [PaymentMethodCode.VAULT]: {
     enabled: false,
   },
   ```

### Place order with vaulted card

This step updates `handlePlaceOrder` so an order can actually be placed with a vaulted card.

1. Navigate to the `blocks/commerce-checkout/commerce-checkout.js` file and find the `handlePlaceOrder` function.

   ```js
   const handlePlaceOrder = async ({ cartId, code }) => {
     await displayOverlaySpinner(loaderRef, $loader, $loaderStatus);
     try {
       // Payment Services credit card
       if (code === paymentsApi.PaymentMethodCode.CREDIT_CARD) {
         const success = await trySubmitPaymentServicesCreditCard();
         if (!success) {
           return;
         }
       }
       await orderApi.placeOrder(cartId);
     } catch (error) {
       console.error(error);
       throw error;
     } finally {
       removeOverlaySpinner(loaderRef, $loader, $loaderStatus);
     }
   };
   ```

2. Extend the `if` condition that guards the call to `trySubmitPaymentServicesCreditCard()` so it also matches vaulted cards.

   ```js
   const handlePlaceOrder = async ({ cartId, code }) => {
     await displayOverlaySpinner(loaderRef, $loader, $loaderStatus);
     try {
       // Payment Services credit card
       if (code === paymentsApi.PaymentMethodCode.CREDIT_CARD
         || code === paymentsApi.PaymentMethodCode.VAULT) {
         const success = await trySubmitPaymentServicesCreditCard();
         if (!success) {
           return;
         }
       }
       await orderApi.placeOrder(cartId);
     } catch (error) {
       console.error(error);
       throw error;
     } finally {
       removeOverlaySpinner(loaderRef, $loader, $loaderStatus);
     }
   };
   ```

### Adjust billing address options

The boilerplate's default checkout layout locates the "Bill to shipping" checkbox above the payment options and the billing address form below them. Since a stored card's billing address is fixed to the card and already rendered inline with it, the checkbox and the form need to be hidden while one is selected. Also, the checkbox needs to move below the payment options, so shoppers are guaranteed to see it on their way to "Place order" if they switch to a method with customizable billing.

<InlineAlert slots="heading, text1" variant="warning" />

### Already rendering Apple Pay, Google Pay, or PayPal buttons?

If you're rendering them inline in the payment section instead of in the "Place order" slot, follow [Add buttons to checkout](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/add-buttons-to-checkout/) first. Rendering them inline usually requires moving the billing address form above the payment section, which conflicts with placing it below in this task.

To make these changes, adapt your `blocks/commerce-checkout` block as follows:

1. Navigate to the `blocks/commerce-checkout/commerce-checkout.js` file and locate the `handleCheckoutValues` function.

   ```js
   function handleCheckoutValues(payload) {
     const { isBillToShipping } = payload;
     $billingForm.style.display = isBillToShipping ? 'none' : 'block';
   }
   ```

2. Replace it with the following code to dynamically hide the billing checkbox and form while a stored card is selected.

   ```js
   function handleCheckoutValues(payload) {
     const { isBillToShipping, selectedPaymentMethod } = payload;
     const isStoredPaymentMethodSelected = !!selectedPaymentMethod?.additionalData?.publicHash;

     $billToShipping.style.display = isStoredPaymentMethodSelected ? 'none' : 'block';
     $billingForm.style.display = (isBillToShipping || isStoredPaymentMethodSelected) ? 'none' : 'block';
   }
   ```

3. In `blocks/commerce-checkout/fragments.js`, find the `createCheckoutFragment` function and ensure both `checkout__bill-to-shipping` and `checkout__billing-form` render after `checkout__payment-methods`, adjusting your layout if needed. In the default layout, only the checkbox needs to move.

   ### Why relocate the bill-to-shipping checkbox?

   Left in its default position above payment options, the checkbox could reappear out of view if a shopper switches from a stored card to a fresh card. By then they've already scrolled down to payment options and may never scroll back up to see it. Moving it below payment guarantees it spawns in their path to "Place order" instead.

   ```html
   <div class="checkout__main">
     <!-- ...other sections -->
     <div class="checkout__payment-methods ${CHECKOUT_BLOCK}"></div>
     <div class="checkout__bill-to-shipping ${CHECKOUT_BLOCK}"></div>
     <div class="checkout__billing-form ${CHECKOUT_BLOCK}"></div>
     <div class="checkout__terms-and-conditions ${CHECKOUT_BLOCK}"></div>
     <div class="checkout__place-order ${CHECKOUT_BLOCK}"></div>
   </div>
   ```

4. Finally, add the following style rule to `blocks/commerce-checkout/commerce-checkout.css` to hide the horizontal divisor when the shopper has stored cards.

   ### Why hide the divisor?

   When a shopper has stored cards, they render inside their own bordered box, so the section's own divisor becomes a redundant second horizontal line right below it.

   ```css
   /* No billing section divisor needed when payment methods shown inside separate box */
   .checkout__payment-methods:has(.checkout-payment-methods__stored-methods) {
     padding-bottom: 0;
     border-bottom: none;
   }
   ```

## Example

See [blocks/commerce-checkout](https://github.com/hlxsites/aem-boilerplate-commerce/tree/payment-services/blocks/commerce-checkout) in the `payment-services` branch of the boilerplate repository for a reference implementation of the vaulted cards integration. This branch also includes the PayPal, Apple Pay, and Google Pay integration covered in a separate how-to.
