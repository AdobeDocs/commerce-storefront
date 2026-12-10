---
title: Payment Services styles
description: CSS classes and customization examples for the Payment Services drop-in.
---

# Payment Services styles

Customize the Payment Services drop-in using CSS classes and design tokens. This page covers the Payment Services-specific container classes and customization examples. For comprehensive information about design tokens, responsive breakpoints, and styling best practices, see [Styling Drop-In Components](../../../developers/dropins/styling/index.md).

## Customization example

Add this to the CSS file of the specific [commerce block](https://github.com/hlxsites/aem-boilerplate-commerce/blob/main/blocks/) where you're using the Payment Services drop-in.

For a complete list of available design tokens (colors, spacing, typography, and more), see the [Design tokens reference](../../../developers/dropins/styling/index.md#design-tokens-reference).

**styles/styles.css**

```diff
 .credit-card-error {
-  padding: var(--spacing-small);
+  padding: var(--spacing-medium);
 }
```

## Container classes

The Payment Services drop-in uses BEM-style class naming. Use the browser DevTools to inspect elements and find specific class names.

```css
/* CheckoutPaymentMethods */
.payment-services-checkout-payment-methods {}

/* CreditCardForm */
.credit-card-error {}
.credit-card-error__icon {}

/* CreditCardForm */
.credit-card-field {}
.credit-card-field__container {}
.credit-card-field__container--error {}
.credit-card-field__error {}
.credit-card-field__label {}

/* CreditCardForm */
.hidden {}
.payment-services-credit-card-form {}
.payment-services-credit-card-form__card-number {}
.payment-services-credit-card-form__eligible-cards {}
.payment-services-credit-card-form__eligible-cards-icon {}
.payment-services-credit-card-form__eligible-cards-selected {}
.payment-services-credit-card-form__eligible-cards-unselected {}
.payment-services-credit-card-form__loading {}
```
