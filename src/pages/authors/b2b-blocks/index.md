---
title: B2B Blocks
description: Complete reference guide for all B2B commerce blocks available in
  the Adobe Commerce boilerplate, organized by business function.
---

# B2B Blocks

This reference provides a complete list of all B2B commerce blocks available for creating your storefront pages. These blocks power B2B storefronts and provide company management, purchase order workflows, quote negotiation, and requisition list features for business-to-business commerce.

If you are new to Commerce blocks, read [Author and developer tasks](https://experienceleague.adobe.com/en/tools/commerce-storefront/merchants/blocks/author-and-developer-tasks/) first. It explains drop-ins, blocks, and pages as three layers, what you can change without code, and when to hand off to a developer.

## B2B commerce blocks

| Commerce Block                                                                                              | Purpose                                                                       | Common Usage                      |
| ----------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | --------------------------------- |
| **Company Management**                                                                                      |                                                                               |                                   |
| [Create Company](./company-management/commerce-company-create.md)                                           | Customers register new companies to access B2B purchasing features            | Company registration pages        |
| [Accept Company Invitation](./company-management/commerce-company-accept-invitation.md)                     | Invited users join companies                                                  | Invitation acceptance pages       |
| [Company Profile](./company-management/commerce-company-profile.md)                                         | Company administrators update business details and contact information        | Company profile pages             |
| [Company Structure](./company-management/commerce-company-structure.md)                                     | Company administrators organize teams and departments                         | Company structure pages           |
| [Company Users](./company-management/commerce-company-users.md)                                             | Company administrators add team members and manage user access                | Company user management pages     |
| [Company Roles and Permissions](./company-management/commerce-company-roles-permissions.md)                 | Company administrators control who can approve orders and access features     | Roles and permissions pages       |
| [Company Credit](./company-management/commerce-company-credit.md)                                           | Company buyers view credit balances and transaction history                   | Company credit pages              |
| [Customer Company](./company-management/commerce-customer-company.md)                                       | Company users view their company affiliation and job title                    | Account information pages         |
| **Purchase Orders**                                                                                         |                                                                               |                                   |
| [Purchase Order Status](./purchase-orders/commerce-b2b-po-status.md)                                        | Users view order status and take actions like approve, reject, or cancel      | Purchase order detail pages       |
| [Purchase Orders Requiring Approval](./purchase-orders/commerce-b2b-po-require-approval-purchase-orders.md) | Approvers see orders awaiting their review and prioritize approval processing | Orders for approval pages         |
| [Purchase Order History Log](./purchase-orders/commerce-b2b-po-history-log.md)                              | Users view audit trails showing who approved orders and when actions occurred | Purchase order detail pages       |
| [Purchase Order Header](./purchase-orders/commerce-b2b-po-header.md)                                        | Users navigate purchase order details with contextual page headers            | Top of purchase order pages       |
| [Customer Purchase Orders](./purchase-orders/commerce-b2b-po-customer-purchase-orders.md)                   | Buyers track their own purchase orders and monitor approval status            | My purchase orders pages          |
| [Company Purchase Orders](./purchase-orders/commerce-b2b-po-company-purchase-orders.md)                     | Managers monitor all company spending and track pending approvals             | Company purchase orders pages     |
| [Purchase Order Comments List](./purchase-orders/commerce-b2b-po-comments-list.md)                          | Team members view order discussions and approval reasons                      | Purchase order detail pages       |
| [Purchase Order Comment Form](./purchase-orders/commerce-b2b-po-comment-form.md)                            | Team members communicate about orders and document decisions                  | Purchase order detail pages       |
| [Purchase Order Checkout Success](./purchase-orders/commerce-b2b-po-checkout-success.md)                    | Buyers receive purchase order confirmation and order numbers                  | Purchase order confirmation pages |
| [Purchase Order Approval Rules List](./purchase-orders/commerce-b2b-po-approval-rules-list.md)              | Administrators view all approval rules and which orders they affect           | Approval rules pages              |
| [Purchase Order Approval Rule Form](./purchase-orders/commerce-b2b-po-approval-rule-form.md)                | Administrators create spending limits and set approval hierarchies            | Create approval rule pages        |
| [Purchase Order Approval Rule Details](./purchase-orders/commerce-b2b-po-approval-rule-details.md)          | Administrators review rule conditions and approval requirements               | Approval rule detail pages        |
| [Purchase Order Approval Flow](./purchase-orders/commerce-b2b-po-approval-flow.md)                          | Users view workflow status and who approved or rejected orders                | Purchase order detail pages       |
| **Quotes**                                                                                                  |                                                                               |                                   |
| [Negotiable Quote](./quotes/commerce-b2b-negotiable-quote.md)                                               | Buyers request custom pricing and negotiate terms with your sales team        | Quote pages                       |
| [Negotiable Quote Template](./quotes/commerce-b2b-negotiable-quote-template.md)                             | Buyers create reusable quote templates for recurring orders                   | Quote template pages              |
| [Quote Checkout](./quotes/commerce-b2b-quote-checkout.md)                                                   | Buyers complete negotiated quote purchases with approved pricing              | Quote checkout pages              |
| **Requisition Lists**                                                                                       |                                                                               |                                   |
| [Requisition Lists](./requisition-lists/commerce-b2b-requisition-list.md)                                   | Buyers create shopping lists for recurring orders                             | Requisition list pages            |
| [Requisition List View](./requisition-lists/commerce-b2b-requisition-list-view.md)                          | Buyers review and add items to cart from saved requisition lists              | Requisition list detail pages     |
| **Shared Blocks**                                                                                           |                                                                               |                                   |
| [Account Nav](./shared-account-and-checkout/commerce-account-nav.md)                                        | Provides account navigation menu for B2B accounts                             | Account section navigation        |
| [Checkout Success](./shared-account-and-checkout/commerce-checkout-success.md)                              | Displays order confirmation after checkout                                    | Order confirmation pages          |

## Setup guides

Some blocks require additional setup and configuration beyond the basic block reference:

- [Personalization setup](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/show-targeted-content/) - Add personalized content to your storefront.
- [Product Recommendations setup](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/add-product-recommendations/) - Set up intelligent product recommendations.

## Using commerce blocks

### Adding a block to your page

1. In the Document Authoring tool, create a table with the block name.
2. Add configuration options as key-value pairs in the table.
3. The block will automatically render when the page is published.

If the table parts (block name row, key-value rows, and merged full-width content rows) are new to you, read [Block table structure](https://experienceleague.adobe.com/en/tools/commerce-storefront/merchants/blocks/block-tables/) and then come back to this reference.

**Examples:**

**Simple block with configuration:**

| commerce-company-credit |      |
| ----------------------- | ---- |
| showHistory             | true |

**Multiple blocks on one page (purchase order detail):**

| commerce-b2b-po-header |   |
| ---------------------- | - |
|                        |   |

| commerce-b2b-po-status |   |
| ---------------------- | - |
|                        |   |

| commerce-b2b-po-approval-flow |   |
| ----------------------------- | - |
|                               |   |

| commerce-b2b-po-comments-list |   |
| ----------------------------- | - |
|                               |   |

| commerce-b2b-po-comment-form |   |
| ---------------------------- | - |
|                              |   |

### Block naming conventions

- All B2B commerce blocks start with "Commerce".
- Block names are case-sensitive.
- Use the exact spelling shown in this reference.
- Hyphens in the reference should be spaces in tables.

### Configuration options

Each block has its own set of configuration options. For detailed configuration information:

- View the [individual block documentation](./company-management/commerce-company-create.md) for specific configuration options.
- Most blocks have optional configuration (they work with defaults).
- Configuration keys are case-sensitive.

## Blocks by page type

For B2B storefronts, add these specialized pages:

### Company management pages

- **Company registration** - Use the Create Company block.
- **Company profile** - Use the Company Profile block.
- **Company administration** - Combine Company Structure, Company Users, and Company Roles and Permissions blocks on separate sections or pages.
- **Company credit** - Use the Company Credit block.

### Purchase order pages

- **Purchase order list** - Use Customer Purchase Orders (for buyers) or Company Purchase Orders (for managers).
- **Purchase order detail** - Combine Purchase Order Header, Purchase Order Status, Purchase Order Approval Flow, Purchase Order Comments List, and Purchase Order Comment Form blocks.
- **Orders for approval** - Use Purchase Orders Requiring Approval block.
- **Approval rules management** - Use Purchase Order Approval Rules List, Purchase Order Approval Rule Form, and Purchase Order Approval Rule Details blocks.

### Quote pages

- **Quote management** - Use Negotiable Quote block.
- **Quote templates** - Use Negotiable Quote Template block.
- **Quote checkout** - Use Quote Checkout block.

### Requisition list pages

- **Requisition list management** - Use Requisition Lists block.
- **Requisition list detail** - Use Requisition List View block.

## Related resources

- [Create your first commerce page](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/create-commerce-page/) - Step-by-step how-to for creating a page.
- [Page metadata](https://experienceleague.adobe.com/en/tools/commerce-storefront/merchants/blocks/page-metadata/) - Configure page-level settings.
- [Section metadata](https://experienceleague.adobe.com/en/tools/commerce-storefront/merchants/blocks/section-metadata/) - Style your page sections.
- [B2C Commerce blocks](https://experienceleague.adobe.com/en/tools/commerce-storefront/merchants/blocks/b2c/) - If you're building a B2C storefront, see the B2C blocks reference.

## Need help?

- **Missing a block?** All available B2B blocks are listed in the table above.
- **Configuration not working?** Review the [individual block documentation](./company-management/commerce-company-create.md) for exact option names.
- **Block not appearing?** Verify the block name is spelled exactly as shown in this reference.
