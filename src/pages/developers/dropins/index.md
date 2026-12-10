---
title: Drop-ins overview
description: Learn what drop-in components are and how to use them.
---

# Drop-ins overview

At this point in the onboarding path, you should already have a locally running boilerplate storefront. This page explains the drop-in system you'll be working with — which drop-ins are available, what every drop-in is made of, and what you can customize. The next page, [Connect a drop-in](./quick-start.md), shows the code pattern you write in each block.

To customize a specific shopper experience, [browse all storefront how-tos](../../how-tos/index.md).

## What is a drop-in component?

A drop-in component is a ready-made npm package that provides the complete user interface and Commerce logic for one shopper job — cart, checkout, product detail, user sign-in, and so on. The boilerplate ships with all B2C drop-ins pre-installed. You wire them up; you do not build them from scratch.

## Available drop-ins

The tables below list every available drop-in. Click a drop-in name to open its reference page, which includes its containers, props, slots, and events.

### B2C drop-ins

| Drop-in                                                                     | Description                                                                                                                    |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| [Cart](../../api-reference/dropins/cart/index.md)                           | Summary of items in the cart; view and manage cart contents, update quantities, and proceed to checkout.                       |
| [Checkout](../../api-reference/dropins/checkout/index.md)                   | Streamlined process for completing a purchase: shipping and payment information, order review, and confirmation.               |
| [Order](../../api-reference/dropins/order/index.md)                         | Tools and containers to manage and display order-related data across pages; supports customer accounts and guest workflows.    |
| [Payment Services](../../api-reference/dropins/payment-services/index.md)   | Renders the credit card form and Apple Pay button for payment details; supports credit/debit cards and Apple Pay.              |
| [Personalization](../../api-reference/dropins/personalization/index.md)     | Displays content conditionally based on Adobe Commerce customer groups, segments, and cart price rules.                        |
| [Product Details](../../api-reference/dropins/product-details/index.md)     | Detailed product information: SKUs, pricing, descriptions, options; supports internationalization and accessibility.           |
| [Product Discovery](../../api-reference/dropins/product-discovery/index.md) | Search results, category listings, and faceted navigation so customers can find and explore products.                          |
| [Recommendations](../../api-reference/dropins/recommendations/index.md)     | Suggests products from browsing patterns (e.g. "Customers who viewed this also viewed"); manageable from Adobe Commerce Admin. |
| [User Account](../../api-reference/dropins/user-account/index.md)           | Personalized experience: order history, account settings, and other account-related features.                                  |
| [User Authentication](../../api-reference/dropins/user-auth/index.md)       | Sign up, sign in, and log out; supports account confirmation, password reset, and optional ReCAPTCHA.                          |
| [Wishlist](../../api-reference/dropins/wishlist/index.md)                   | Lets guests and registered customers save products to purchase later.                                                          |

### B2B drop-ins

Business-to-business (B2B) drop-ins cover workflows such as company administration, negotiable quotes, and purchase orders. You wire them up with the same three parts described next in [Anatomy of a drop-in](#anatomy-of-a-drop-in): npm package, initializer, and containers. Enable B2B features on your Commerce instance so the APIs and company data these packages expect are available.

| Drop-in                                                                           | Description                                                                                                 |
| --------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| [Company Management](../../api-reference/dropins-b2b/company-management/index.md) | Company profile management, role-based permissions, legal address and contact information.                  |
| [Company Switcher](../../api-reference/dropins-b2b/company-switcher/index.md)     | Switch between multiple companies a user is associated with; company context and GraphQL header management. |
| [Purchase Order](../../api-reference/dropins-b2b/purchase-order/index.md)         | Purchase order workflows, approval rules, and purchase order history for B2B transactions.                  |
| [Quote Management](../../api-reference/dropins-b2b/quote-management/index.md)     | Negotiable quotes: request, negotiation, approval, and tracking for B2B customers.                          |
| [Quick Order](../../api-reference/dropins-b2b/quick-order/index.md)               | Bulk ordering by SKU, search, and CSV upload; Grid Ordering for configurable products on PDP.               |
| [Requisition List](../../api-reference/dropins-b2b/requisition-list/index.md)     | Create and manage requisition lists for repeat and bulk ordering; multiple lists per account.               |

## Anatomy of a drop-in

Every drop-in has three parts. Understanding these three parts is the key to reading and writing commerce block code.

| Part                          | What it is                                                                                                                        | Where you find it                                       |
| ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| npm package                   | The published code for that drop-in                                                                                               | `node_modules/@dropins/storefront-*` and `package.json` |
| Initializer                   | A JavaScript file that configures the drop-in once — sets the GraphQL endpoint, loads placeholder text, and registers the drop-in | `scripts/initializers/<dropin>.js`                      |
| [Containers](./containers.md) | The individual UI panels that the drop-in exposes for you to place on a page                                                      | Imported from `@dropins/storefront-*/containers/`       |

When you open a commerce block file in the boilerplate, you will see all three of these parts: an import of the initializer, an import of a container, and a call that renders the container into a `div` on the page. [Connect a drop-in](./quick-start.md) shows exactly how those three lines fit together.

<InlineAlert slots="heading, text1" variant="info" />

### The boilerplate already has this wired

If you are working from the Commerce boilerplate, the initializer files already exist in `scripts/initializers/` and the npm packages are already installed. You can open any commerce block to see a real example before you write your own.

## What you can customize

Each drop-in exposes several layers of customization. Most projects need only the first two. The rest exist for cases where configuration alone is not enough.

The table below shows every approach with links to the details.

| Approach                                                                                                               | Description                                                                                                                                       |
| ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Design tokens](./styling/branding.md)                                                                                 | Override Adobe Commerce design tokens (colors, typography, spacing, shapes) for quick, global brand changes.                                      |
| [CSS classes](./styling/index.md)                                                                                      | Override or add CSS classes to restyle specific areas of a drop-in beyond what tokens provide.                                                    |
| [Slots](./slots.md)                                                                                                    | Use built-in extension points to add or replace UI and behavior in drop-in components.                                                            |
| [Arrange block layouts](https://experienceleague.adobe.com/en/tools/commerce-storefront/blocks/arrange-block-layouts/) | Configure where drop-in containers appear on the page via HTML fragments and block layout.                                                        |
| [Content enrichment](../../authors/customization/enrichment.md)                                                        | Add content above or below commerce blocks by product SKU, category, and the physical position on the page.                                       |
| [Localization](./localization/labeling.md)                                                                             | Use the placeholder system to override default drop-in text and support multiple languages.                                                       |
| [Dictionaries](./localization/dictionaries.md)                                                                         | Customize drop-in dictionaries (deep-merge) for localization, branding, and multi-language support.                                               |
| [Localizing links](./localization/linking.md)                                                                          | Manage localized internal links in the boilerplate so users stay within their chosen locale.                                                      |
| [Extend a drop-in](./extending.md)                                                                                     | Add new features and Commerce API integrations to existing drop-ins (for example, gift messages in checkout).                                     |
| [Build custom features](https://experienceleague.adobe.com/en/tools/commerce-storefront/blocks/build-custom-features/) | Build a storefront feature inside a custom commerce block by composing an existing drop-in's data and components, without creating a new drop-in. |
| [Extension options](./extend-or-create.md)                                                                             | Decide when to extend an existing drop-in, substitute with a third-party solution, or create a new one.                                           |

## What's next

You now know which drop-ins are available and what every drop-in is made of. For more on the container piece specifically, see [Containers](./containers.md). Or jump straight to [Connect a drop-in](./quick-start.md), which shows the three-line pattern — import the initializer, import a container, render it — with a complete working example.
