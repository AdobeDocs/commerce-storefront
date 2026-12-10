---
title: OrderProductList container
description: Render ordered products or return lines as cards with price,
  discount, tax, and attribute details pulled from the order payload.
---

# OrderProductList container

The `OrderProductList` container displays a list of products associated with a specific order or return. Each item in the list is represented by a product card containing details such as the price, applied discounts, tax information, final amount, and product attributes.

The settings for displaying tax amounts can be configured at **Stores** > Configuration > **Sales** > **Tax** > **Order, Invoices, Credit Memos Display Settings**.

![OrderProductList container](../../../images/acab1b9dbdf2-order-product-list.png)

OrderProductList container

## Configurations

The `OrderProductList` container provides the following configuration options:

| Options                 | Type           | Req? | Description                                                                                                                                                  |
| ----------------------- | -------------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| className               | string         | No   | Allows custom CSS classes to be applied to the form.                                                                                                         |
| orderData               | OrderDataModel | No   | A structured object containing transformed order data. It can be passed as an initial value and used as a fallback if data is not received from the backend. |
| withHeader              | boolean        | No   | Controls the visibility of the container header, allowing it to be shown or hidden.                                                                          |
| showConfigurableOptions | function       | No   | Allows rendering additional product parameters during container integration by defining key-value pairs for further customization.                           |
| routeProductDetails     | function       | No   | A function that returns the URL for the product details page. Receives the product data as an argument.                                                      |

## Example

The following example demonstrates how to render the `OrderProductList` container:

```javascript
export default async function decorate(block) {
  await orderRenderer.render(OrderProductList, {
    routeProductDetails: (product) => `/products/${product.productUrlKey}/${product.product.sku}`,
  })(block);
}
```
