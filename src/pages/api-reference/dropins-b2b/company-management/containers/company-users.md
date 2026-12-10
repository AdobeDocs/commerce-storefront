---
title: CompanyUsers Container
description: Learn about the CompanyUsers container in the Company Management drop-in.
---

# CompanyUsers Container

Manages company users including adding, editing, removing users, and controlling user status (Active/Inactive).

## Configuration

The `CompanyUsers` container provides the following configuration options:

| Parameter         | Type | Req? | Description |
| ----------------- | ---- | ---- | ----------- |
| No configurations | -    | -    | -           |

## Slots

This container does not expose any customizable slots.

## Usage

The following example demonstrates how to use the `CompanyUsers` container:

```js
import { render as provider } from '@dropins/storefront-company-management/render.js';
import { CompanyUsers } from '@dropins/storefront-company-management/containers/CompanyUsers.js';

await provider.render(CompanyUsers, {})(block);
```
