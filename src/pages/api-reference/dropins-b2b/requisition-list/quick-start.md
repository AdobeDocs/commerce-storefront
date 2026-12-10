---
title: Requisition List Quick Start
description: Quick reference and getting started guide for the Requisition List drop-in.
---

# Requisition List Quick Start

Get started with the Requisition List drop-in to enable reusable product lists for repeat B2B ordering.

## Quick example

The Requisition List drop-in is included in the [Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce). This example shows the basic pattern:

```js
// 1. Import initializer (handles all setup)
import '../../scripts/initializers/requisition-list.js';

// 2. Import the container you need
import RequisitionListForm from '@dropins/storefront-requisition-list/containers/RequisitionListForm.js';

// 3. Import the provider
import { render as provider } from '@dropins/storefront-requisition-list/render.js';

// 4. Render in your block
export default async function decorate(block) {
  await provider.render(RequisitionListForm, {
    // Configuration options - see Containers page
  })(block);
}
```

**New to drop-ins?** See the [Connect a drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/quick-start/) guide for complete step-by-step instructions.

## Quick reference

**Import paths:**

- Initializer: `import '../../scripts/initializers/requisition-list.js'`
- Containers: `import ContainerName from '@dropins/storefront-requisition-list/containers/ContainerName.js'`
- Provider: `import { render } from '@dropins/storefront-requisition-list/render.js'`

**Package:** `@dropins/storefront-requisition-list`

**Example container:** `RequisitionListForm`

## Learn more

- [Containers](./containers/index.md) - Available UI components and configuration options
- [Initialization](./initialization.md) - Customize initializer settings and data models
- [Functions](./functions.md) - Control drop-in behavior programmatically
- [Events](./events.md) - Listen to and respond to drop-in state changes
- [Slots](./slots.md) - Extend containers with custom content
