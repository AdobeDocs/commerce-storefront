---
title: SellerAssistedBuyingSettings container
description: Learn about the SellerAssistedBuyingSettings container in the User
  Account drop-in.
---

# SellerAssistedBuyingSettings container

The `SellerAssistedBuyingSettings` container lets customers manage their remote shopping assistance preference. It shows a checkbox that enables or disables an administrator's ability to access and manage the customer's shopping session. It also renders an optional tooltip, a dismissible warning when assistance is turned off, and a message when the feature is not available at the store level.

This container is part of the seller-assisted buying feature. For the end-to-end flow and Admin setup, see [Seller-assisted buying](../seller-assisted-buying.md).

![Remote shopping assistance consent checkbox](../../../images/cfa4e41cc7dc-SAB-Settings.png)

Remote shopping assistance consent checkbox

## Configuration

| Parameter   | Type     | Req? | Description                                                                                                                                                 |
| ----------- | -------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className` | `string` | No   | Custom CSS class applied to the root container element. Merged with the default class. Use to apply brand styles or integrate with a utility CSS framework. |

## Slots

This container does not expose any customizable slots.

## Usage

The boilerplate already includes the `commerce-seller-assisted-buying-settings` block, which renders this container with no additional configuration. No changes are required to place the preference control on a page.

To apply a custom CSS class to the container root, pass `className` to the render call in the block file:

```js
await accountRenderer.render(SellerAssistedBuyingSettings, {
  className: 'my-settings-wrapper',
})(container);
```

<InlineAlert slots="heading, text1" variant="info" />

### Note

Admin-configured values take precedence over dictionary values for the checkbox label and tooltip text. When the Admin has not set custom values at **Stores** > **Settings** > **Configuration** > **Customers** > **Login as Customer**, the container falls back to the dictionary defaults. See [Seller-assisted buying](../seller-assisted-buying.md).

[//]: # "Verified against adobe-commerce/storefront-account src/types/sellerAssistedBuyingSettings.types.ts (SellerAssistedBuyingSettingsProps: className?) and src/containers/SellerAssistedBuyingSettings/SellerAssistedBuyingSettings.tsx."
