---
title: User account sidebar
description: Learn about the slots provided in the user account drop-in component.
---

# User account sidebar

The user account sidebar is not part of the account component, but it is implemented as a block within the boilerplate (`commerce-account-sidebar`). Its primary function is to render a configurable sidebar menu for the user account, managed through Document Authoring.

![User account sidebar](../../images/507ece09eb9b-sidebar-overview.png)

User account sidebar

## Configurations

The `commerce-account-sidebar` block can be integrated into various pages via Document Authoring, as demonstrated in the screenshot below.

![Configuration parameters](../../images/79ee6f2e287a-sidebar1.png)

Configuration parameters

The content of the `commerce-account-sidebar` block is fully manageable through Document Authoring, specifically within the `/customer/sidebar-fragment` document. This structure allows for easy customization and updates, as shown in the following example:

![Configuration structure](../../images/9fc711a8be02-sidebar2.png)

Configuration structure

The configuration structure includes:

- **Menu item name**
  - **Second line** (optional descriptive text)
  - **Link** (URL for navigation)
  - **SDK icon name** (icon representation for each menu item)
