---
title: ProductDescription
description: Configure the ProductDescription container for the product details
  page drop-in component.
---

# ProductDescription

The `ProductDescription` container displays the detailed description of a product on the product details page.

The container receives initial product data during [initialization](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/product-details/initialization/) to preload the component and, being event-driven, updates with data emitted to `pdp/data` within the event scope.

## ProductDescription configurations

The `ProductDescription` container provides the following configuration options:

| Option | Type   | Req? | Description                                                                                                     |
| ------ | ------ | ---- | --------------------------------------------------------------------------------------------------------------- |
| scope  | string | No   | Unique identifier for the PDP context. Only containers rendered with this scope will respond to product events. |

## Example

The following example demonstrates how to configure the `ProductDescription` container:

```js
return productRenderer.render(ProductDescription, {
  scope: 'modal', // optional
});
```
