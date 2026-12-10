---
title: CompanyProfile Container
description: Learn about the CompanyProfile container in the Company Management drop-in.
---

# CompanyProfile Container

Manages company profile information including legal name, VAT/Tax ID, contact details, and `payment/shipping` configurations.

## Configuration

The `CompanyProfile` container provides the following configuration options:

| Parameter     | Type     | Req? | Description                                                                                                                                                                        |
| ------------- | -------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `className`   | `string` | No   | Adds custom CSS classes to the container element. Use to override default styles, integrate with existing design systems, or apply conditional styling based on application state. |
| `initialData` | `object` | No   | Preloaded data for the model before backend data is fetched. Use for testing, SSR, or improving initial load.                                                                      |

## Slots

This container exposes the following slots for customization:

| Slot          | Type        | Required | Description                                    |
| ------------- | ----------- | -------- | ---------------------------------------------- |
| `CompanyData` | `SlotProps` | No       | Customize company profile information display. |

## Usage

The following example demonstrates how to use the `CompanyProfile` container:

```js
import { render as provider } from '@dropins/storefront-company-management/render.js';
import { CompanyProfile } from '@dropins/storefront-company-management/containers/CompanyProfile.js';

await provider.render(CompanyProfile, {
  className: "Example Name",
  initialData: {},
  slots: {
    // Add custom slot implementations here
  }
})(block);
```
