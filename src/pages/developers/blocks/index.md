---
title: Blocks overview
description: Technical reference for all commerce blocks in the boilerplate,
  organized by functionality and integration patterns.
---

# Blocks overview

This reference provides technical details for all commerce blocks included in the boilerplate. Each block integrates one or more drop-in components to provide complete Commerce functionality — see [Drop-in documentation](../dropins/index.md) if you're not yet familiar with what a drop-in is.

For step-by-step customization tasks, [browse all storefront how-tos](../../how-tos/index.md).

## Quick reference by functionality

The Merchant topic column links to merchant-facing documentation when you need the block title authors use in documents. The Block column links to the GitHub source folder.

[//]: # "Block column: GitHub source. Merchant topic: internal merchant docs when a topic exists."

| Block                                                                                                                                             | Merchant topic                                                                                                                  | Primary Drop-ins                                                               | Key Features                                                                                           |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------ |
| Shopping Experience                                                                                                                               |                                                                                                                                 |                                                                                |                                                                                                        |
| [Product List Page](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/product-list-page)                                      | [Product List Page](../../authors/b2c-blocks/product-details-and-lists/product-list-page.md)                                    | storefront-product-discovery, tools, storefront-wishlist, storefront-cart      | Search, filtering, sorting, pagination, wishlist integration                                           |
| [Product Details](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/product-details)                                          | [Product Details](../../authors/b2c-blocks/product-details-and-lists/product-details.md)                                        | tools, storefront-pdp, storefront-wishlist, storefront-cart                    | Product options, pricing, add to cart, wishlist toggle                                                 |
| [Product Recommendations](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/product-recommendations)                          | [Product Recommendations](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/add-product-recommendations/) | tools, storefront-cart, storefront-recommendations, storefront-wishlist        | AI-powered recommendations, multiple page types                                                        |
| [Targeted Block](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/targeted-block)                                            | [Personalization](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/show-targeted-content/)               | storefront-personalization                                                     | Customer segment targeting, customer group targeting, cart rule conditions, fragment or inline content |
| [Cart](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-cart)                                                       | [Commerce Cart](../../authors/b2c-blocks/cart-and-checkout/commerce-cart.md)                                                    | tools, storefront-cart, storefront-wishlist                                    | Item management, coupon codes, gift options, move to wishlist                                          |
| [Mini Cart](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-mini-cart)                                             | [Commerce Mini Cart](../../authors/b2c-blocks/cart-and-checkout/commerce-mini-cart.md)                                          | storefront-cart, tools                                                         | Dropdown cart summary, quick view, checkout navigation                                                 |
| [Checkout](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-checkout)                                               | [Commerce Checkout](../../authors/b2c-blocks/cart-and-checkout/commerce-checkout.md)                                            | tools, storefront-order, storefront-checkout, storefront-payment-services      | Complete checkout flow, shipping, payment, order review                                                |
| [Checkout Success](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-checkout-success)                               | [Checkout Success](../../authors/b2b-blocks/shared-account-and-checkout/commerce-checkout-success.md)                           | tools, storefront-order, storefront-checkout, storefront-cart, storefront-auth | Order confirmation, order status and shipping, cost summary, gift options recap, guest sign-up         |
| Customer Account                                                                                                                                  |                                                                                                                                 |                                                                                |                                                                                                        |
| [Login](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-login)                                                     | [Commerce Login](../../authors/b2c-blocks/accounts/commerce-login.md)                                                           | storefront-auth                                                                | Email/password authentication, redirect handling                                                       |
| [Create Account](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-create-account)                                   | [Commerce Create Account](../../authors/b2c-blocks/accounts/commerce-create-account.md)                                         | storefront-auth                                                                | Registration form, email confirmation, privacy policy consent                                          |
| [Confirm Account](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-confirm-account)                                 | [Commerce Confirm Account](../../authors/b2c-blocks/accounts/commerce-confirm-account.md)                                       | storefront-auth, tools                                                         | Email confirmation landing, account activation, success notification with logout action                |
| [Forgot Password](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-forgot-password)                                 | [Commerce Forgot Password](../../authors/b2c-blocks/accounts/commerce-forgot-password.md)                                       | storefront-auth, tools                                                         | Password reset request, email trigger                                                                  |
| [Create Password](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-create-password)                                 | [Commerce Create Password](../../authors/b2c-blocks/accounts/commerce-create-password.md)                                       | storefront-auth, tools                                                         | Password reset completion for signed-out visitors, success notification, logout action                 |
| [Account Header](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-account-header)                                   | [Commerce Account Header](../../authors/b2c-blocks/accounts/commerce-account-header.md)                                         | tools                                                                          | Configurable header title                                                                              |
| [Account Sidebar](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-account-sidebar)                                 | [Commerce Account Sidebar](../../authors/b2c-blocks/accounts/commerce-account-sidebar.md)                                       | tools, storefront-account                                                      | Account navigation menu, active state management                                                       |
| [Addresses](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-addresses)                                             | [Commerce Addresses](../../authors/b2c-blocks/accounts/commerce-addresses.md)                                                   | storefront-account                                                             | Address CRUD operations, authentication required, minified or full view modes                          |
| [Customer Information](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-customer-information)                       | [Commerce Customer Information](../../authors/b2c-blocks/accounts/commerce-customer-information.md)                             | storefront-account                                                             | Profile editing, email/name updates, authentication required                                           |
| [Customer Details](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-customer-details)                               | [Commerce Customer Details](../../authors/b2c-blocks/accounts/commerce-customer-details.md)                                     | storefront-order                                                               | Customer info display in order context                                                                 |
| [Seller-Assisted Buying Settings](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-seller-assisted-buying-settings) | [Seller-Assisted Buying](../../authors/b2c-blocks/accounts/seller-assisted-buying.md)                                           | storefront-account                                                             | Assistance opt-in toggle, feature availability check, login required, inline feedback                  |
| [Seller-Assisted Buying Activity](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-seller-assisted-buying-activity) | [Seller-Assisted Buying](../../authors/b2c-blocks/accounts/seller-assisted-buying.md)                                           | storefront-account                                                             | Customer's activity history, paginated table, login required, empty and error states                   |
| Order Management                                                                                                                                  |                                                                                                                                 |                                                                                |                                                                                                        |
| [Orders List](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-orders-list)                                         | [Commerce Orders List](../../authors/b2c-blocks/orders-and-returns/commerce-orders-list.md)                                     | storefront-account, tools                                                      | Order history, authentication required, tracking links, configurable view modes                        |
| [Search Order](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-search-order)                                       | [Commerce Search Order](../../authors/b2c-blocks/orders-and-returns/commerce-search-order.md)                                   | storefront-auth, storefront-order, tools                                       | Guest and customer order lookup, inline sign-in prompt, authentication-aware routing                   |
| [Order Header](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-order-header)                                       | [Commerce Order Header](../../authors/b2c-blocks/orders-and-returns/commerce-order-header.md)                                   | tools                                                                          | Order title header, back-to-orders link, live update via order/data event                              |
| [Order Status](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-order-status)                                       | [Commerce Order Status](../../authors/b2c-blocks/orders-and-returns/commerce-order-status.md)                                   | storefront-order                                                               | Order status display, return creation routing, authentication-aware                                    |
| [Order Product List](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-order-product-list)                           | [Commerce Order Product List](../../authors/b2c-blocks/orders-and-returns/commerce-order-product-list.md)                       | storefront-order, storefront-cart, tools                                       | Line items, product images, read-only gift options recap                                               |
| [Order Cost Summary](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-order-cost-summary)                           | [Commerce Order Cost Summary](../../authors/b2c-blocks/orders-and-returns/commerce-order-cost-summary.md)                       | storefront-order                                                               | Subtotal, taxes, shipping, discounts, grand total                                                      |
| [Shipping Status](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-shipping-status)                                 | [Commerce Shipping Status](../../authors/b2c-blocks/orders-and-returns/commerce-shipping-status.md)                             | storefront-order, tools                                                        | Shipment tracking, carrier info, delivery status                                                       |
| [Order Comments](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-order-comments)                                   | [Commerce Order Comments](../../authors/b2c-blocks/orders-and-returns/commerce-order-comments.md)                               | storefront-order                                                               | Order comments display, read-only view, empty state handling                                           |
| Returns & Exchanges                                                                                                                               |                                                                                                                                 |                                                                                |                                                                                                        |
| [Returns List](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-returns-list)                                       | [Commerce Returns List](../../authors/b2c-blocks/orders-and-returns/commerce-returns-list.md)                                   | storefront-order, tools                                                        | Return history, authentication required, tracking links, configurable view modes                       |
| [Create Return](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-create-return)                                     | [Commerce Create Return](../../authors/b2c-blocks/orders-and-returns/commerce-create-return.md)                                 | storefront-order, tools                                                        | Return request form, item selection, reason codes                                                      |
| [Order Returns](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-order-returns)                                     | [Commerce Order Returns](../../authors/b2c-blocks/orders-and-returns/commerce-order-returns.md)                                 | tools, storefront-order                                                        | Return details for specific order                                                                      |
| [Return Header](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-return-header)                                     | [Commerce Return Header](../../authors/b2c-blocks/orders-and-returns/commerce-return-header.md)                                 | tools                                                                          | Return title header, back-to-returns link, live update via order/data event                            |
| Gift Options                                                                                                                                      |                                                                                                                                 |                                                                                |                                                                                                        |
| [Gift Options](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-gift-options)                                       | [Commerce Gift Options](../../authors/b2c-blocks/cart-and-checkout/commerce-gift-options.md)                                    | storefront-cart                                                                | Read-only gift options display, order context                                                          |
| Wishlist                                                                                                                                          |                                                                                                                                 |                                                                                |                                                                                                        |
| [Wishlist](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/commerce-wishlist)                                               | [Commerce Wishlist](../../authors/b2c-blocks/accounts/commerce-wishlist.md)                                                     | storefront-cart, storefront-pdp, storefront-wishlist, storefront-auth, tools   | Saved items, move to cart, item management                                                             |

## Integration patterns

Every commerce block follows the same lifecycle: Edge Delivery Services decorates the block, the block's initializer activates its drop-in, and the drop-in renders into the block. See [How blocks connect to drop-ins](./blocks-and-dropins.md#how-blocks-connect-to-drop-ins) for the full sequence with code.

For patterns like reading block configuration, coordinating multiple drop-ins, using slots, and listening to the event bus, see [Customize blocks](./customize-blocks.md).

## Implementation details

### Drop-in dependencies

All drop-ins are loaded via import maps defined in `head.html`:

```json
{
  "imports": {
    "@dropins/storefront-cart/": "/scripts/__dropins__/storefront-cart/",
    "@dropins/storefront-checkout/": "/scripts/__dropins__/storefront-checkout/"
  }
}
```

### Provider initialization

Every drop-in has one initializer file in `scripts/initializers/` (for example `cart.js`, `auth.js`, `order.js`). See [How blocks connect to drop-ins](./blocks-and-dropins.md#how-blocks-connect-to-drop-ins) for the initializer-to-render sequence, and [Storefront configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/) for endpoint and header setup details.

### Styling

Each block includes:

1. **Base styles**: Block-specific CSS in `blocks/*/block-name.css`
2. **Global design tokens**: Shared design tokens and CSS classes in `styles/styles.css`, picked up automatically by drop-in UI components. See [Branding](../dropins/styling/branding.md).

## Blocks by page type

### Essential implementations

Every storefront requires these pages:

- **Homepage**: Product Recommendations, Product List Page
- **Product Page (PDP)**: Product Details, Product Recommendations
- **Cart Page**: Cart, Product Recommendations
- **Checkout Page**: Checkout
- **Order Confirmation Page**: Checkout Success
- **Account Dashboard**: Account Header, Account Sidebar

### Common additions

Enhance your storefront with:

- **Sign In and Registration**: Login, Create Account, Confirm Account, Forgot Password, Create Password
- **Wishlist Page**: Wishlist
- **Order Tracking**: Search Order, Order Status, Orders List, Order Comments
- **Returns Portal**: Create Return, Returns List, Order Returns
- **Account Management**: Addresses, Customer Information

## Performance considerations

For storefront-wide guidance see [Performance best practices](../production/performance.md).

### Lazy loading

Blocks load in phases, following the standard Edge Delivery Services pattern in `scripts/scripts.js`:

1. The first section (the one with the largest contentful paint) decorates eagerly; every other section on the page loads immediately after — not gated by scroll position.
2. Drop-in modules are only fetched when the block that imports them runs, so a page without a checkout block never loads checkout's drop-in modules.
3. A few blocks add their own scroll-based behavior on top of this — for example, Product Recommendations lazy-loads on mobile using an intersection observer.

### Critical rendering path

For optimal performance:

1. Keep the Mini Cart badge and search button in the header — visible on every page — but load their full panels only when the shopper opens them.
2. Defer non-critical blocks below the fold.
3. Use Product Recommendations sparingly (loads ML models).

Any block or drop-in container that's hidden by default should follow the same pattern. See [Load hidden UI on demand](../production/performance.md#load-hidden-ui-on-demand) in Performance best practices.

## Development workflow

Start the local dev server with `npm start` (runs `aem up`) and edit block JavaScript or CSS directly — changes hot-reload automatically. See [Running locally](../boilerplate/index.md#running-locally) for the full command reference, demo and custom backend setup, and troubleshooting.

To build a new commerce feature as a custom block, see [Build custom features](./build-custom-features.md) for the full pattern: reusing an existing drop-in's API functions, SDK components, and the event bus.
