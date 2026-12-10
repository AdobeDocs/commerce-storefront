---
title: Coupons container
description: Add a coupons field inside OrderSummary that calls
  applyCouponsToCart and wire labels through slots without extra container
  props.
---

# Coupons container

The `Coupons` container manages the application of coupons to the shopping cart. It provides a text box for users to enter coupon codes. The container uses the `applyCouponsToCart` function to apply the coupon to the cart.

![Coupons container](../../../images/910f7358e5da-apply-coupon.png)

Coupons container

## Configurations

The `Coupons` container has no public configuration options. Render it without any props inside an `OrderSummary` slot.

## Example configuration

The following example demonstrates how to render the `Coupons` container as part of the OrderSummary slot:

```js
{
  provider.render(OrderSummary, {
    routeCheckout: () => '#checkout',
    slots: {
      Coupons: (ctx) => {
        const coupons = document.createElement('div');

        provider.render(Coupons)(coupons);

        ctx.appendChild(coupons);
      },
    },
    showTotalSaved: true,
  })('.cart__order-summary'),
}
```
