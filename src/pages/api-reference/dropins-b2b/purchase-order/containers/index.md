---
title: Purchase Order Containers
description: Overview of containers available in the Purchase Order drop-in.
---

# Purchase Order Containers

The **Purchase Order** drop-in provides pre-built container components for integrating into your storefront.

## What are Containers?

Containers are pre-built UI components that combine functionality, state management, and presentation. They provide a complete solution for specific features and can be customized through props, slots, and CSS.

## Available Containers

| Container                                                              | Description                                                                                                    |
| ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [ApprovalRuleDetails](./approval-rule-details.md)                      | Displays detailed information for a specific purchase order approval rule including conditions and approvers.  |
| [ApprovalRuleForm](./approval-rule-form.md)                            | Provides a form for creating or editing purchase order approval rules with validation and submission handling. |
| [ApprovalRulesList](./approval-rules-list.md)                          | Displays a list of purchase order approval rules with options to create, edit, and view rule details.          |
| [CompanyPurchaseOrders](./company-purchase-orders.md)                  | Displays all purchase orders for the entire company with filtering, sorting, and pagination capabilities.      |
| [CustomerPurchaseOrders](./customer-purchase-orders.md)                | Displays purchase orders created by the currently authenticated customer with management controls.             |
| [PurchaseOrderApprovalFlow](./purchase-order-approval-flow.md)         | Manages the approval workflow for a purchase order including approval actions and status updates.              |
| [PurchaseOrderCommentForm](./purchase-order-comment-form.md)           | Provides a form for adding comments to a purchase order with validation and submission handling.               |
| [PurchaseOrderCommentsList](./purchase-order-comments-list.md)         | Displays the list of comments associated with a purchase order in chronological order.                         |
| [PurchaseOrderConfirmation](./purchase-order-confirmation.md)          | Displays confirmation details after a purchase order is successfully created or approved.                      |
| [PurchaseOrderHistoryLog](./purchase-order-history-log.md)             | Displays the chronological history of actions and status changes for a purchase order.                         |
| [PurchaseOrderStatus](./purchase-order-status.md)                      | Displays the current status and detailed information for a specific purchase order.                            |
| [RequireApprovalPurchaseOrders](./require-approval-purchase-orders.md) | Displays purchase orders that require approval from the currently authenticated user.                          |

<InlineAlert slots="heading, text1" variant="info" />

### Tip

Each container is designed to work independently but can be composed together to create comprehensive user experiences.
