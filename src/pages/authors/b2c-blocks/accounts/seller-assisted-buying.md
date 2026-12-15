---
title: Seller-Assisted Buying
description: Let store administrators sign in as a customer and shop on their
  behalf. Two blocks support this feature on your customer account pages.
---

# Seller-Assisted Buying

Seller-assisted buying lets a store administrator sign in as a customer and act on their behalf — browsing products, adding items to a cart, and placing orders. A banner at the top of every page tells the administrator they are browsing as that customer. Afterward, the customer can see every administrator action in their account activity log.

Two blocks support this feature on the customer account pages:

- `commerce-seller-assisted-buying-settings` — lets the customer allow or revoke administrator access to their account.
- `commerce-seller-assisted-buying-activity` — shows the customer a history of administrator actions taken during assisted sessions.

Before using this feature, complete the prerequisite setup in the [Login as Customer](https://experienceleague.adobe.com/en/docs/commerce-admin/customers/customer-accounts/manage/login-as-customer) guide on Experience League: enable the feature in store configuration, grant the Admin user role permission, and ensure the customer has allowed remote shopping assistance either from their account or from the customer's edit page in the Admin. This feature requires Storefront Compatibility Package v4.8.25+ for Adobe Commerce 2.4.8, or v4.9.0+ for Adobe Commerce 2.4.9. It is not yet available for Adobe Commerce 2.4.7.

## What shoppers see

![Remote shopping assistance consent checkbox](../../images/cfa4e41cc7dc-SAB-Settings.png)

Customer preference control — the customer uses this to allow or revoke administrator access

![Administrator activity log showing actions from a seller-assisted buying session](../../images/c267710a85b4-SAB-log.png)

Administrator activity log — the customer reviews actions taken by an administrator during assisted sessions

The session banner appears at the top of every page while an administrator is browsing as a customer.

![Session banner showing administrator connection status and Close Session button](../../images/2fad77ef2cb3-SAB-Boilerplate.png)

Session banner displayed during an administrator-assisted buying session

## Sign in as a customer

Once you have generated a one-time password (OTP) from the customer's edit page in the Admin:

1. Go to your storefront sign-in page.

2. Enter the customer's email address and paste the OTP as the password, then sign in.

   The session banner appears at the top of every page. You are now browsing as the customer.

<InlineAlert slots="heading, text1" variant="warning" />

### Caution

Every action you take during the session — adding items to the cart, updating addresses, placing orders — is applied to the actual customer's account and recorded in their activity log.

## End a session

1. Click **Close Session** in the banner at the top of the page.

   The session ends and you are redirected to the home page.

The customer can also revoke administrator access at any time from their account settings page using the `commerce-seller-assisted-buying-settings` block.

## Block tables

Neither block requires any configuration rows. A header-only table is enough to place the block on a page.

Place `commerce-seller-assisted-buying-settings` on your customer account settings page:

| commerce-seller-assisted-buying-settings |
| ---------------------------------------- |

Place `commerce-seller-assisted-buying-activity` on your customer account activity page:

| commerce-seller-assisted-buying-activity |
| ---------------------------------------- |

## Related resources

- [Login as Customer](https://experienceleague.adobe.com/en/docs/commerce-admin/customers/customer-accounts/manage/login-as-customer) — full Admin setup and OTP generation steps on Experience League
