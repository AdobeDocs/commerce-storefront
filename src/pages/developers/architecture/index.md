---
title: Storefront architecture
description: Understand Adobe Commerce storefront page loading, drop-in
  communication, and Commerce services so you can trace behavior and investigate
  problems.
---

# Storefront architecture

Trace a storefront's behavior by following how its pages load, how drop-ins communicate, and where Commerce data comes from. These connections help you understand a feature or investigate a problem.

## The runtime model

A storefront page brings together content, code, and Commerce data:

![Edge Delivery Services delivers page content and storefront code to the shopper's browser. The storefront code then requests Commerce data.](../images/f7c1a2cd4d39-diagram.png)

Edge Delivery Services delivers page content and storefront code to the shopper's browser. The storefront code then requests Commerce data.

- Page content: Authors manage text, images, and page settings in an authoring tool such as DA.live. This content is separate from the storefront code.
- Storefront code: The project's JavaScript and styles control how pages look and behave. Edge Delivery Services, Adobe's delivery system, sends this code and the page content to the shopper's browser. Commerce blocks render the included drop-ins in that browser.
- Commerce data: Connected Commerce services supply product information and shopping data, such as prices and cart contents. These services form the [backend](../project-setup/backends.md). A project can use one commerce platform or combine services from more than one.

For example, a product page can show an authored promotion next to a price supplied by Commerce. Storefront code controls how they appear together.

The event bus lets shopping features coordinate within that browser. Configuration determines which services receive their API requests.

## Catalog requests and shopping operations

Storefront requests serve two different purposes:

- Catalog requests retrieve product details, prices, search results, and recommendations.
- Shopping operations read or update carts, complete checkout, and manage customer accounts and orders.

Adobe Commerce as a Cloud Service supports both parts of the shopping experience. With Adobe Commerce Optimizer, the storefront uses its catalog and product-discovery services while an existing commerce platform handles shopping operations.

The storefront starter code has separate API clients for catalog requests and core Commerce operations. These are different responsibilities even when the clients use the same endpoint address.

See [Commerce services at a glance](./commerce-services-and-backends.md) for the service relationships and [Storefront configuration](../project-setup/commerce-configuration.md) for connection settings.

## Go deeper

Choose the topic that matches the part of your storefront you want to understand.

[How a page loads](./how-a-page-loads.md)

The step-by-step timeline from an authored document to a Commerce API call in the browser.

[Drop-ins at a glance](./drop-ins-at-a-glance.md)

What a drop-in package contains and where to go when you need to extend or customize an existing shopping feature.

[How drop-ins coordinate](./drop-ins-on-a-page.md)

How multiple drop-ins on the same page communicate through a shared event bus so cart, checkout, and auth stay in sync.

[Commerce services at a glance](./commerce-services-and-backends.md)

Where catalog data and shopping operations come from, and how the backend configuration connects them to the storefront.

## More help on this topic

- [Blocks and drop-ins](../blocks/blocks-and-dropins.md) connects the architecture to block responsibilities and project files.
- [Event bus](./events.md) is the detailed implementation reference for communication between drop-ins. Start with [How drop-ins coordinate](./drop-ins-on-a-page.md) for the conceptual model.
