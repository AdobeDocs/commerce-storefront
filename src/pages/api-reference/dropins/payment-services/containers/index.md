---
title: Payment Services Containers
description: Overview of containers available in the Payment Services drop-in.
---

# Payment Services Containers

The **Payment Services** drop-in provides pre-built container components for integrating into your storefront.

## What are Containers?

Containers are pre-built UI components that combine functionality, state management, and presentation. They provide a complete solution for specific features and can be customized through props, slots, and CSS.

## Available Containers

| Container                                     | Description                                                                                                                                          |
| --------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| [ApplePay](./apple-pay.md)                    | The `ApplePay` container renders a checkout button that enables macOS and iOS users to pay using Apple Pay.                                          |
| [CreditCard](./credit-card.md)                | The `CreditCard` container renders a form for shoppers to enter credit or debit card details during checkout.                                        |
| [GooglePay](./google-pay.md)                  | The `GooglePay` container renders a checkout button that enables shoppers to pay using Google Pay.                                                   |
| [PayPalButtons](./paypal-buttons.md)          | The `PayPalButtons` container renders a set of checkout buttons that enables shoppers to pay using PayPal, Venmo, Pay Later, or a debit/credit card. |
| [VaultedCreditCard](./vaulted-credit-card.md) | The `VaultedCreditCard` container displays the details of a saved credit or debit card.                                                              |

<InlineAlert slots="heading, text1" variant="info" />

### Tip

Each container is designed to work independently but can be composed together to create comprehensive user experiences.
