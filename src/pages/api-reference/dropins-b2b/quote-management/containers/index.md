---
title: Quote Management Containers
description: Overview of containers available in the Quote Management drop-in.
---

# Quote Management Containers

The **Quote Management** drop-in provides pre-built container components for integrating into your storefront.

## What are Containers?

Containers are pre-built UI components that combine functionality, state management, and presentation. They provide a complete solution for specific features and can be customized through props, slots, and CSS.

## Available Containers

| Container                                                              | Description                                                                                                                                 |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| [ItemsQuoted](./items-quoted.md)                                       | Displays a summary of items that have been quoted, providing a quick overview of quoted products.                                           |
| [ItemsQuotedTemplate](./items-quoted-template.md)                      | Displays items stored in a quote template for reuse in future quote requests.                                                               |
| [ManageNegotiableQuote](./manage-negotiable-quote.md)                  | Provides comprehensive quote management capabilities for existing quotes.                                                                   |
| [ManageNegotiableQuoteTemplate](./manage-negotiable-quote-template.md) | Provides the interface for managing quote templates with template-specific actions and details.                                             |
| [OrderSummary](./order-summary.md)                                     | Displays a comprehensive pricing breakdown for quotes including subtotal calculations, applied discounts, tax information, and grand total. |
| [OrderSummaryLine](./order-summary-line.md)                            | Renders individual line items within the order summary such as subtotal, shipping, or tax rows.                                             |
| [QuoteCommentsList](./quote-comments-list.md)                          | Displays all comments and communications between buyer and seller for a negotiable quote.                                                   |
| [QuoteHistoryLog](./quote-history-log.md)                              | Shows the complete history of actions, status changes, and updates for a quote throughout its lifecycle.                                    |
| [QuoteSummaryList](./quote-summary-list.md)                            | Displays quote metadata including quote ID, status, dates, buyer information, and shipping details.                                         |
| [QuoteTemplateCommentsList](./quote-template-comments-list.md)         | Displays all comments associated with a quote template.                                                                                     |
| [QuoteTemplateHistoryLog](./quote-template-history-log.md)             | Shows the complete history of changes and updates for a quote template.                                                                     |
| [QuoteTemplatesListTable](./quote-templates-list-table.md)             | Displays all quote templates in a paginated table with search, filter, and action capabilities.                                             |
| [QuotesListTable](./quotes-list-table.md)                              | Displays a list of quotes with pagination capabilities, status indicators, page size selection, and item range display.                     |
| [RequestNegotiableQuoteForm](./request-negotiable-quote-form.md)       | Enables customers to request new negotiable quotes from their cart contents.                                                                |
| [ShippingAddressDisplay](./shipping-address-display.md)                | Shows the selected shipping address for a quote or a warning if there is no shipping address set.                                           |

<InlineAlert slots="heading, text1" variant="info" />

### Tip

Each container is designed to work independently but can be composed together to create comprehensive user experiences.
