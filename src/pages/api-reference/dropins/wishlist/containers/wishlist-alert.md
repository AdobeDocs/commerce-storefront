---
title: WishlistAlert container
description: Flash inline alerts after wishlist actions succeed or fail so
  shoppers get immediate feedback next to the list or toggle.
---

# WishlistAlert container

The `WishlistAlert` container displays notifications that give feedback about actions performed in a wishlist drop-in component.

![Wishlist container](../../../images/64d220c13ba6-wishlist-alert.png)

WishlistAlert container

## Configurations

The `WishlistAlert` container provides the following configuration options:

| Options         | Type   | Req? | Description                                                                                                            |
| --------------- | ------ | ---- | ---------------------------------------------------------------------------------------------------------------------- |
| action          | string | Yes  | Specifies the action to notify the user about. Valid values are: "add", "remove", "move", "addError" and "removeError. |
| item            | object | Yes  | The wishlist item where the action is performed.                                                                       |
| routeToWishlist | string | No   | Specifies the URL to show when the wishlist has products.                                                              |

## Example

The following example demonstrates how to render the `WishlistAlert` container:

```javascript
provider.render(Wishlist, {
    action: 'add', // or 'remove', 'move', 'addError', 'removeError'
    item: { product: { name: 'Sample Product' } },
    routeToWishlist: '/wishlist',
  });
```
