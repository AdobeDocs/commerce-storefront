---
title: How-tos for authors and developers
description: Find storefront tasks for authors and developers, from creating
  commerce pages and changing labels to customizing checkout, search, and
  analytics.
---

# How-tos for authors and developers

Create commerce pages, update storefront content, or customize shopper features. Choose an author task to work with content and settings, or a developer task to change storefront code.

## How-tos for authors

Start here when your task involves authoring storefront content rather than changing code.

### Pages and blocks

| How-to                                                                       | Result                                                              |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| [Create a commerce page](../authors/getting-started/create-commerce-page.md) | Build a category page with commerce blocks and metadata.            |
| [Build a category page manually](./manual-category-page.md)                  | Author a category page and its search engine optimization metadata. |
| [Add a block to a page](./add-block-to-page.md)                              | Place and configure a supported Commerce or content block.          |
| [Add page metadata](./add-page-metadata.md)                                  | Set the page's title, description, and other page-level properties. |
| [Apply section styling](./apply-section-styling.md)                          | Apply a supported style to the section around your blocks.          |

### Products and campaigns

| How-to                                                                                  | Result                                                                          |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [Preview a product](./preview-product.md)                                               | View live product data in the shared template and check a real product URL.     |
| [Feature a product on a campaign page](./feature-product-on-campaign-page.md)           | Display one product's shopping controls on a campaign page.                     |
| [Add supporting content to product pages](./add-supporting-content-to-product-pages.md) | Place headings, images, or companion blocks around the shared product template. |
| [Show enrichment content](./show-enrichment-content.md)                                 | Show supporting content only for selected products or categories.               |
| [Show targeted content](./show-targeted-content.md)                                     | Show content to selected customer groups, segments, or cart-rule audiences.     |
| [Add product recommendations](./add-product-recommendations.md)                         | Display a recommendation unit on a storefront page.                             |

### Labels and experiments

| How-to                                                                    | Result                                                                      |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| [Change labels and placeholders](./change-labels-and-placeholders.md)     | Update the words shoppers see in commerce blocks.                           |
| [Create a page experiment](./create-page-experiment.md)                   | Connect an alternate page to the original and compare versions in preview.  |
| [Test alternate storefront labels](./test-alternate-storefront-labels.md) | Give one experiment variant different labels without changing the original. |

### Publishing and translation

| How-to                                                              | Result                                                                                      |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [Copy content between projects](./copy-content-between-projects.md) | Copy storefront content to another Document Authoring project, then preview and publish it. |
| [Translate storefront content](./translate-storefront-content.md)   | Translate documents into another language and hand off Commerce-specific checks.            |
| [Submit a storefront sitemap](./submit-storefront-sitemap.md)       | Submit your sitemap to Google Search Console and check its processing status.               |

### Checkout agreements

| How-to                                                    | Result                                                   |
| --------------------------------------------------------- | -------------------------------------------------------- |
| [Add terms and conditions](./add-terms-and-conditions.md) | Add agreement documents and checkbox labels to checkout. |

For authoring concepts and block settings, see the [authoring guide](../authors/authoring/index.md) and [commerce block reference](../authors/authoring/blocks.md).

Use the [page metadata](../authors/authoring/page-metadata.md) and [section metadata](../authors/authoring/section-metadata.md) references when configuring page and section settings.

## How-tos for developers

Start here when your task involves changing storefront code. Each how-to describes the result you'll build. Check its requirements before you begin.

- [Product and category pages](#product-and-category-pages)
- [Cart and checkout](#cart-and-checkout)
- [Accounts and wishlist](#accounts-and-wishlist)
- [Orders](#orders)
- [Search](#search)
- [Analytics](#analytics)

### Product and category pages

| How-to                                                                    | What you'll build                                                         |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| [Add breadcrumbs to product and category pages](./breadcrumbs-plp-pdp.md) | Show a breadcrumb trail on category and product pages.                    |
| [Add gift options to a product page](./gift-options.md)                   | Add gift options to the product page and save them to the cart.           |
| [Add a Notify Me button](./notify-me-cta.md)                              | Replace Add to Cart with a Notify Me button when an item is out of stock. |
| [Generate category pages programmatically](./automatic-category-page.md)  | Create category-page documents with a script and publish them in bulk.    |

### Cart and checkout

| How-to                                                                                        | What you'll build                                                                           |
| --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [Add a custom payment method](./add-payment-method.md)                                        | Integrate a third-party payment provider.                                                   |
| [Add custom product lines to the cart summary](./add-product-lines-to-cart-summary.md)        | Add custom lines tied to products in the cart summary.                                      |
| [Add messages to the mini cart](./add-messages-to-mini-cart.md)                               | Show inline feedback when items are added or updated in the mini cart.                      |
| [Add payment buttons to checkout](./add-buttons-to-checkout.md)                               | Show PayPal, Apple Pay, or Google Pay buttons for the selected payment method.              |
| [Configure buy online, pick up in store](./buy-online-pickup-in-store.md)                     | Build a flow that lets shoppers buy online and collect their order in a store.              |
| [Configure the cart summary](./configure-cart-summary.md)                                     | Restyle the cart summary layout and savings display.                                        |
| [Customize order summary lines](./order-summary-lines.md)                                     | Change the lines shown in the cart's order summary.                                         |
| [Enable product variation updates in the cart](./enable-product-variation-updates-in-cart.md) | Let shoppers change product variations from the cart and mini cart.                         |
| [Implement multi-step checkout](./multi-step.md)                                              | Replace the default checkout with a multi-step flow.                                        |
| [Integrate address verification](./address-integration.md)                                    | Connect a third-party address verification service.                                         |
| [Use saved cards in checkout](./vaulted-cards-in-checkout.md)                                 | Let shoppers pay with a saved card, using the pre-release versions required by this how-to. |
| [Validate a shipping address](./validate-shipping-address.md)                                 | Confirm a suggested address before the order is placed.                                     |

### Accounts and wishlist

| How-to                                                                                     | What you'll build                                                                                                          |
| ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| [Add stored payment methods to My Account](./payment-services-my-account.md)               | Show saved Payment Services cards on the My Account page.                                                                  |
| [Customize the address form layout](./customize-layout.md)                                 | Rearrange the fields in the account address form.                                                                          |
| [Display an additional wishlist](./render-additional-wishlist.md)                          | Use a reference pattern for a separate list alongside the shopper's main wishlist, with Save for Later as the example.     |
| [Sign in or create an account for AI agents](./sign-in-or-create-account-for-ai-agents.md) | Add an OAuth 2.0 handoff that returns an authorization code to an AI agent after a shopper signs in or creates an account. |
| [Validate a saved address](./validate-address.md)                                          | Confirm a suggested address when a shopper saves it.                                                                       |

### Orders

| How-to                                                  | What you'll build                              |
| ------------------------------------------------------- | ---------------------------------------------- |
| [Implement order cancellation](./order-cancellation.md) | Let shoppers cancel an order after placing it. |

### Search

| How-to                                                              | What you'll build                                          |
| ------------------------------------------------------------------- | ---------------------------------------------------------- |
| [Combine content and product search results](./federated-search.md) | Show content and product results in one search experience. |
| [Configure search redirects](./search-redirects.md)                 | Send specific search terms straight to a target page.      |

### Analytics

| How-to                                                                       | What you'll build                                                               |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| [Instrument analytics events](./instrument-analytics-events.md)              | Publish Adobe Client Data Layer events when you bypass or replace the drop-ins. |
| [Publish an add-to-cart event](./instrument-add-to-cart-event.md)            | Publish an add-to-cart event from a custom add-to-cart action.                  |
| [Publish a product page view event](./instrument-product-page-view-event.md) | Publish a product-page-view event from a custom product page.                   |
