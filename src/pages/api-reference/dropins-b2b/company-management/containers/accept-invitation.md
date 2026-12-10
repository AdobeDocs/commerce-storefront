---
title: AcceptInvitation Container
description: Learn about the AcceptInvitation container in the Company Management drop-in.
---

# AcceptInvitation Container

Processes company invitation acceptance from email links and displays the result to the user.

## Configuration

The `AcceptInvitation` container provides the following configuration options:

| Parameter         | Type       | Req? | Description                                                                                                                                                               |
| ----------------- | ---------- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `routeMyAccount`  | `function` | No   | Returns the URL for the customer account page. Used for the 'Go to My Account' button after successful invitation acceptance.                                             |
| `routeLogin`      | `function` | No   | Returns the URL for the login page. Used when the user is not authenticated and needs to sign in.                                                                         |
| `isAuthenticated` | `boolean`  | No   | Indicates the current authentication status. When true, the container renders the acceptance flow; when false, it prompts the user to log in first.                       |
| `labels`          | `object`   | No   | Optional labels for overriding the default text. Supports keys: `title`, `loadingText`, `successTitle`, `successMessage`, `errorTitle`, `myAccountButton`, `loginButton`. |

## Slots

This container does not expose any customizable slots.

## Usage

The following example demonstrates how to use the `AcceptInvitation` container:

```js
import { render as provider } from '@dropins/storefront-company-management/render.js';
import { AcceptInvitation } from '@dropins/storefront-company-management/containers/AcceptInvitation.js';

await provider.render(AcceptInvitation, {
  routeMyAccount: () => `/customer/account`,
  routeLogin: () => `/customer/login`,
  isAuthenticated
})(block);
```
