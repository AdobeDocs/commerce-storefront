---
title: Requisition List Containers
description: Overview of containers available in the Requisition List drop-in.
---

# Requisition List Containers

The **Requisition List** drop-in provides pre-built container components for integrating into your storefront.

## What are Containers?

Containers are pre-built UI components that combine functionality, state management, and presentation. They provide a complete solution for specific features and can be customized through props, slots, and CSS.

## Available Containers

| Container                                                          | Description                                                                                                                                       |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| [RequisitionListForm](./requisition-list-form.md)                  | Provides a form for creating or editing the requisition list's name and description.                                                              |
| [RequisitionListGrid](./requisition-list-grid.md)                  | Displays requisition lists in a grid layout with filtering, sorting, and selection capabilities.                                                  |
| [RequisitionListHeader](./requisition-list-header.md)              | Displays header information for a requisition list including name, description, and action buttons.                                               |
| [RequisitionListSelector](./requisition-list-selector.md)          | Provides a selector interface for choosing a requisition list when adding products from the catalog.                                              |
| [RequisitionListView](./requisition-list-view.md)                  | Displays the contents of a specific requisition list including items, quantities, and management actions.                                         |
| [ShareRequisitionListContent](./share-requisition-list-content.md) | Provides the UI for sharing a requisition list with company colleagues via a generated link or by email.                                          |
| [SharedRequisitionList](./shared-requisition-list.md)              | Handles the recipient side of the sharing flow by loading a read-only preview from the token and letting the recipient import the list on demand. |

<InlineAlert slots="heading, text1" variant="info" />

### Tip

Each container is designed to work independently but can be composed together to create comprehensive user experiences.
