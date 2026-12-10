---
title: User Account Containers
description: Overview of containers available in the User Account drop-in.
---

# User Account Containers

The **User Account** drop-in provides pre-built container components for integrating into your storefront.

## What are Containers?

Containers are pre-built UI components that combine functionality, state management, and presentation. They provide a complete solution for specific features and can be customized through props, slots, and CSS.

## Available Containers

| Container                                                            | Description                                                                                                        |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| [AddressForm](./address-form.md)                                     | Learn about the `AddressForm` container.                                                                           |
| [AddressValidation](./address-validation.md)                         | Configure the `AddressValidation` container to present suggested and original addresses for shopper confirmation.  |
| [Addresses](./addresses.md)                                          | Learn about the Addresses container.                                                                               |
| [CustomerInformation](./customer-information.md)                     | Learn about the `CustomerInformation` container.                                                                   |
| [OrdersList](./orders-list.md)                                       | Learn about the `OrdersList` container.                                                                            |
| [PaymentMethods](./payment-methods.md)                               | List stored payment methods in My Account; shoppers confirm removal in a dialog before the vault token is deleted. |
| [Seller-assisted buying](../seller-assisted-buying.md)               | End-to-end overview of seller-assisted buying across Auth, Account, and Order drop-ins.                            |
| [SellerAssistedBuyingActivity](./seller-assisted-buying-activity.md) | Show a read-only log of administrator actions taken during seller-assisted buying sessions.                        |
| [SellerAssistedBuyingSettings](./seller-assisted-buying-settings.md) | Let customers enable or disable remote shopping assistance for their account.                                      |

<InlineAlert slots="heading, text1" variant="info" />

### Tip

Each container is designed to work independently but can be composed together to create comprehensive user experiences.
