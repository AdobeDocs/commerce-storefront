---
title: B2C Blocks
description: Complete reference guide for all B2C commerce blocks available in
  the Adobe Commerce boilerplate, organized by shopping experience.
---

# B2C Blocks

This reference provides a complete list of all B2C commerce blocks available for creating your storefront pages. These blocks power standard B2C storefronts and provide essential shopping, account, and order management features for direct-to-consumer commerce.

If you are new to Commerce blocks, read [Author and developer tasks](https://experienceleague.adobe.com/en/tools/commerce-storefront/merchants/blocks/author-and-developer-tasks/) first. It explains drop-ins, blocks, and pages as three layers, what you can change without code, and when to hand off to a developer.

## B2C commerce blocks

| Commerce Block                                                                                                                  | Purpose                                                                                                       | Common Usage                                                   |
| ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| **Shopping Experience**                                                                                                         |                                                                                                               |                                                                |
| [Product List Page](./product-details-and-lists/product-list-page.md)                                                           | Displays product listings with filtering, sorting, and pagination                                             | Category pages, search results pages                           |
| [Product Details](./product-details-and-lists/product-details.md)                                                               | Shows detailed product information with images, pricing, and options                                          | Individual product pages (PDP)                                 |
| [Product Recommendations](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/add-product-recommendations/) | Displays AI-powered product recommendations                                                                   | Product pages, cart page, homepage                             |
| [Commerce Cart](./cart-and-checkout/commerce-cart.md)                                                                           | Shows shopping cart with items, pricing, and cart management                                                  | Cart page                                                      |
| [Commerce Mini Cart](./cart-and-checkout/commerce-mini-cart.md)                                                                 | Displays cart summary in a dropdown or overlay                                                                | Site header, global navigation                                 |
| **Customer Account**                                                                                                            |                                                                                                               |                                                                |
| [Commerce Login](./accounts/commerce-login.md)                                                                                  | Provides customer login form                                                                                  | Login page, account access page                                |
| [Commerce Forgot Password](./accounts/commerce-forgot-password.md)                                                              | Initiates password reset process                                                                              | Password recovery page                                         |
| [Commerce Create Password](./accounts/commerce-create-password.md)                                                              | Sets new password after reset                                                                                 | Password reset landing page                                    |
| [Commerce Addresses](./accounts/commerce-addresses.md)                                                                          | Manages shipping and billing addresses                                                                        | Account address book page                                      |
| [Commerce Customer Information](./accounts/commerce-customer-information.md)                                                    | Displays and edits customer profile details                                                                   | Account profile page                                           |
| [Commerce Customer Details](./accounts/commerce-customer-details.md)                                                            | Shows customer information in order context                                                                   | Order details page                                             |
| [Commerce Account Header](./accounts/commerce-account-header.md)                                                                | Displays account navigation and user information                                                              | Account section header                                         |
| [Commerce Account Sidebar](./accounts/commerce-account-sidebar.md)                                                              | Provides account navigation menu                                                                              | Account section sidebar                                        |
| [Seller-Assisted Buying](./accounts/seller-assisted-buying.md)                                                                  | Lets administrators shop on a customer's behalf; includes customer preference control and activity log blocks | Customer account settings page, customer account activity page |
| **Order Management**                                                                                                            |                                                                                                               |                                                                |
| [Commerce Orders List](./orders-and-returns/commerce-orders-list.md)                                                            | Lists all customer orders with status and details                                                             | Order history page                                             |
| [Commerce Search Order](./orders-and-returns/commerce-search-order.md)                                                          | Allows guest order lookup by order number and email                                                           | Guest order tracking page                                      |
| [Commerce Order Header](./orders-and-returns/commerce-order-header.md)                                                          | Displays order number, date, and status                                                                       | Order details page header                                      |
| [Commerce Order Status](./orders-and-returns/commerce-order-status.md)                                                          | Shows detailed order status and tracking information                                                          | Order details page                                             |
| [Commerce Order Product List](./orders-and-returns/commerce-order-product-list.md)                                              | Lists products in the order with images and details                                                           | Order details page                                             |
| [Commerce Order Cost Summary](./orders-and-returns/commerce-order-cost-summary.md)                                              | Shows order totals, taxes, shipping, and discounts                                                            | Order details page, order confirmation                         |
| [Commerce Shipping Status](./orders-and-returns/commerce-shipping-status.md)                                                    | Displays shipment tracking and delivery information                                                           | Order details page, tracking page                              |
| **Returns & Exchanges**                                                                                                         |                                                                                                               |                                                                |
| [Commerce Returns List](./orders-and-returns/commerce-returns-list.md)                                                          | Lists all return requests with status                                                                         | Account returns page                                           |
| [Commerce Create Return](./orders-and-returns/commerce-create-return.md)                                                        | Initiates return request with item selection and reasons                                                      | Return request page                                            |
| [Commerce Order Returns](./orders-and-returns/commerce-order-returns.md)                                                        | Shows return details for a specific order                                                                     | Order details page                                             |
| [Commerce Return Header](./orders-and-returns/commerce-return-header.md)                                                        | Displays return request number and status                                                                     | Return details page                                            |
| **Gift Options**                                                                                                                |                                                                                                               |                                                                |
| [Commerce Gift Options](./cart-and-checkout/commerce-gift-options.md)                                                           | Allows adding gift messages and gift wrapping                                                                 | Cart page, checkout page                                       |
| **Wishlist**                                                                                                                    |                                                                                                               |                                                                |
| [Commerce Wishlist](./accounts/commerce-wishlist.md)                                                                            | Displays saved items for later purchase                                                                       | Wishlist page, account section                                 |

## Setup guides

Some blocks require additional setup and configuration beyond the basic block reference:

- [Personalization setup](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/show-targeted-content/) - Add personalized content to your storefront.
- [Product Recommendations setup](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/add-product-recommendations/) - Set up intelligent product recommendations.

## Using commerce blocks

### Adding a block to your page

1. In the Document Authoring tool, create a table with the block name.
2. Add configuration options as key-value pairs in the table.
3. The block will automatically render when the page is published.

If the table parts (block name row, key-value rows, and occasional merged full-width content rows) are new to you, read [Block table structure](https://experienceleague.adobe.com/en/tools/commerce-storefront/merchants/blocks/block-tables/) and then come back to this reference.

**Example:**

| Commerce Cart |       |
| ------------- | ----- |
| Hide Heading  | false |
| Max Items     | 10    |

### Block naming conventions

- All commerce blocks start with "Commerce" (except Product blocks).
- Block names are case-sensitive.
- Use the exact spelling shown in this reference.
- Hyphens in the reference (for example, "Mini Cart") should be spaces in tables.

### Configuration options

Each block has its own set of configuration options. For detailed configuration information:

- View the [individual block documentation](./cart-and-checkout/commerce-cart.md) for specific configuration options.
- Most blocks have optional configuration (they work with defaults).
- Configuration keys are case-sensitive.

## Blocks by page type

### Essential pages

Every B2C storefront needs these core pages:

- **Homepage**: Product Recommendations, Product List Page
- **Product Page**: Product Details, Product Recommendations
- **Cart**: Commerce Cart, Product Recommendations
- **Checkout**: Commerce Checkout
- **Account Dashboard**: Commerce Account Header, Commerce Account Sidebar

### Optional pages

Enhance your B2C storefront with these additional pages:

- **Wishlist**: Commerce Wishlist
- **Order Tracking**: Commerce Search Order, Commerce Order Status
- **Returns**: Commerce Create Return, Commerce Returns List
- **Address Management**: Commerce Addresses

## Related resources

- [Create your first commerce page](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/create-commerce-page/) - Step-by-step how-to for creating a category page.
- [Page metadata](https://experienceleague.adobe.com/en/tools/commerce-storefront/merchants/blocks/page-metadata/) - Configure page-level settings.
- [Section metadata](https://experienceleague.adobe.com/en/tools/commerce-storefront/merchants/blocks/section-metadata/) - Style your page sections.
- [B2B Commerce blocks](../b2b-blocks/index.md) - If you're building a B2B storefront, see the B2B blocks reference.

## Need help?

- **Missing a block?** All available B2C blocks are listed in the table above.
- **Configuration not working?** Review the [individual block documentation](./cart-and-checkout/commerce-cart.md) for exact option names.
- **Block not appearing?** Verify the block name is spelled exactly as shown in this reference.
