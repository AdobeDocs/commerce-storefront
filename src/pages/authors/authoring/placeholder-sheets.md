---
title: Placeholder sheets
description: Find which placeholders sheet controls each Commerce block and see
  what labels each sheet contains.
---

# Placeholder sheets

Each Commerce block reads the words shoppers see — button text, headings, and messages — from a placeholders sheet stored in Document Authoring. Each sheet has two columns: Key (the fixed identifier the drop-in looks up) and Value (the text shoppers see). This page lists every sheet and what part of the storefront it controls so you can find the right one quickly. To change a value, see [Labels and placeholders](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/change-labels-and-placeholders/).

## Standard storefront sheets

The following placeholder sheets ship with the Adobe Commerce boilerplate and are present on every storefront. Each name links to the live JSON on the boilerplate so you can see the current keys and values.

| Sheet                                                                                                     | What it controls                                                                                                                                        |
| --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [global](https://main--boilerplate--adobe-commerce.aem.page/placeholders/global.json)                     | Labels reused across the storefront, such as the quantity selector, the shared "Add to Cart" text, and back-navigation links used by multiple drop-ins. |
| [pdp](https://main--boilerplate--adobe-commerce.aem.page/placeholders/pdp.json)                           | Product detail page — price labels, add-to-cart button, quantity controls, and the out-of-stock message.                                                |
| [cart](https://main--boilerplate--adobe-commerce.aem.page/placeholders/cart.json)                         | Mini cart and full cart page — headings, line items, edit and view actions, and totals.                                                                 |
| [checkout](https://main--boilerplate--adobe-commerce.aem.page/placeholders/checkout.json)                 | Checkout flow — shipping and billing addresses, address validation, payment, and order placement.                                                       |
| [payment-services](https://main--boilerplate--adobe-commerce.aem.page/placeholders/payment-services.json) | Payment Services credit card form — field labels, placeholders, and validation messages.                                                                |
| [order](https://main--boilerplate--adobe-commerce.aem.page/placeholders/order.json)                       | Order list, order detail, and the create-return and returns flows.                                                                                      |
| [auth](https://main--boilerplate--adobe-commerce.aem.page/placeholders/auth.json)                         | Sign-in, account creation, password reset, and account-confirmation labels and validation messages.                                                     |
| [account](https://main--boilerplate--adobe-commerce.aem.page/placeholders/account.json)                   | Signed-in customer pages — profile, addresses, change-password, and notification preferences.                                                           |
| [search](https://main--boilerplate--adobe-commerce.aem.page/placeholders/search.json)                     | Product listing and search results — empty-results message, sort options, and search errors.                                                            |
| [wishlist](https://main--boilerplate--adobe-commerce.aem.page/placeholders/wishlist.json)                 | Wishlist actions — empty state, add and move alerts, and the sign-in prompt.                                                                            |
| [recommendations](https://main--boilerplate--adobe-commerce.aem.page/placeholders/recommendations.json)   | Product recommendation cards — add-to-cart, select-options, and view-product labels.                                                                    |

## B2B drop-in sheets

The sheets below ship with the matching B2B drop-ins and appear in your `placeholders/` folder only when those drop-ins are installed on your storefront. Each name links to the live JSON on the B2B boilerplate so you can see the default keys and values.

| Sheet                                                                                                         | What it controls                                                                              |
| ------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [company](https://main--boilerplate-b2b--adobe-commerce.aem.page/placeholders/company.json)                   | Company Management drop-in — company structure, roles, users, and team-administration labels. |
| [purchase-order](https://main--boilerplate-b2b--adobe-commerce.aem.page/placeholders/purchase-order.json)     | Purchase Order drop-in — creating a purchase order, the approval flow, and confirmation.      |
| [quote-management](https://main--boilerplate-b2b--adobe-commerce.aem.page/placeholders/quote-management.json) | Quote Management drop-in — the request-a-quote button and negotiable-quote messages.          |
| [quick-order](https://main--boilerplate-b2b--adobe-commerce.aem.page/placeholders/quick-order.json)           | Quick Order drop-in — bulk add by SKU, CSV upload, and variant search.                        |
| [requisition-list](https://main--boilerplate-b2b--adobe-commerce.aem.page/placeholders/requisition-list.json) | Requisition List drop-in — saved item lists for fast reordering.                              |
