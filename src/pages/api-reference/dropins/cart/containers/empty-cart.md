---
title: EmptyCart container
description: Show the cart empty state, friendly copy, and routing helpers so
  shoppers can resume browsing or navigate to a merchandised landing page.
---

# EmptyCart container

The `EmptyCart` container renders a message or component indicating that the cart is empty.
It can provide navigation options to continue shopping or explore products.

![EmptyCart container](../../../images/849ad99e6f90-empty-cart.png)

EmptyCart container

## Configurations

The `EmptyCart` container provides the following configuration options:

| Parameter  | Type       | Required | Description                                   |
| ---------- | ---------- | -------- | --------------------------------------------- |
| `routeCTA` | `function` | No       | Callback function that returns an empty cart. |

## Example configuration

The following example demonstrates how to render the `EmptyCart` container:

```js
provider.render(EmptyCart, {
  routeCTA: startShoppingURL ? () => startShoppingURL : undefined,
})($emptyCart),
```

\`;
