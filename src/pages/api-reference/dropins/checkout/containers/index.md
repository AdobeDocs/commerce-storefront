---
title: Checkout Containers
description: Overview of containers available in the Checkout drop-in.
---

# Checkout Containers

The **Checkout** drop-in provides pre-built container components for integrating into your storefront.

## What are Containers?

Containers are pre-built UI components that combine functionality, state management, and presentation. They provide a complete solution for specific features and can be customized through props, slots, and CSS.

## Available Containers

| Container                                              | Description                                                                                                                                         |
| ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| [AddressValidation](./address-validation.md)           | Configure the `AddressValidation` container to present suggested vs.                                                                                |
| [BillToShippingAddress](./bill-to-shipping-address.md) | Configure the `BillToShippingAddress` container to manage and display the billing address form during checkout.                                     |
| [EstimateShipping](./estimate-shipping.md)             | Learn how the `EstimateShipping` container displays shipping costs during checkout.                                                                 |
| [LoginForm](./login-form.md)                           | Configure the `LoginForm` container to handle user email input and validation during checkout.                                                      |
| [MergedCartBanner](./merged-cart-banner.md)            | Configure the `MergedCartBanner` container to display notifications when items from an old cart are merged into the current cart.                   |
| [OutOfStock](./out-of-stock.md)                        | Configure the `OutOfStock` container to handle and display out-of-stock items in the cart.                                                          |
| [PaymentMethods](./payment-methods.md)                 | Configure the `PaymentMethods` container to manage and display available payment methods during checkout.                                           |
| [PaymentOnAccount](./payment-on-account.md)            | *Enrichment needed - add description to `_dropin-enrichments/checkout/containers.json`*                                                             |
| [PlaceOrder](./place-order.md)                         | Configure the `PlaceOrder` container to handle the final checkout step, including place order action, button disablement, and main slot management. |
| [PurchaseOrder](./purchase-order.md)                   | *Enrichment needed - add description to `_dropin-enrichments/checkout/containers.json`*                                                             |
| [ServerError](./server-error.md)                       | Configure the `ServerError` container to handle and display server error messages during checkout.                                                  |
| [ShippingMethods](./shipping-methods.md)               | Configure the `ShippingMethods` container to manage and display available shipping methods during checkout.                                         |
| [TermsAndConditions](./terms-and-conditions.md)        | Configure the `TermsAndConditions` container to manage and display the terms and conditions form during checkout.                                   |

<InlineAlert slots="heading, text1" variant="info" />

### Tip

Each container is designed to work independently but can be composed together to create comprehensive user experiences.
