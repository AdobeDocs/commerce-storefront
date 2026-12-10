---
title: Requisition List
description: Learn about the features and functions of the Requisition List
  drop-in component.
---

# Requisition List

The Requisition List drop-in lets B2B customers manage requisition lists on Adobe Commerce storefronts. It supports multiple lists per account. Company users can add products to a list from product detail pages and product list pages.

## Supported Commerce features

The following table provides an overview of the Adobe Commerce features that the Requisition List drop-in supports:

| Feature                                                                             | Status    |
| ----------------------------------------------------------------------------------- | --------- |
| Create and manage requisition lists                                                 | Supported |
| Multiple requisition lists per account                                              | Supported |
| Add products from product pages                                                     | Supported |
| Add products from list pages                                                        | Supported |
| Requisition list item management                                                    | Supported |
| Update item quantities                                                              | Supported |
| Delete items and lists                                                              | Supported |
| Add list items to cart                                                              | Supported |
| Move items between lists                                                            | Supported |
| Copy items between lists                                                            | Supported |
| Batch item operations                                                               | Supported |
| Requisition list grid view                                                          | Supported |
| Customer authentication required                                                    | Supported |
| GraphQL API integration                                                             | Supported |
| Share requisition list via email                                                    | Supported |
| Share requisition list via link and import                                          | Supported |
| Mark requisition lists as public                                                    | Supported |
| Share public requisition lists via email or link with signed-in or guest recipients | Supported |
| Add public requisition list items to a guest or customer cart                       | Supported |

<InlineAlert slots="heading, text1" variant="info" />

### Quick Order and lists

Quick Order in the storefront adds lines to the cart. There is no out-of-the-box API or UI flow to bulk-add SKUs from Quick Order straight into an existing requisition or favorites list. If you need that path, plan a custom integration rather than assuming the Quick Order surface updates requisition lists.
