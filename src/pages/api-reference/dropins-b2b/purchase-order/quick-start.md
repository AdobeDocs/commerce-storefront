---
title: Purchase Order Quick Start
description: Quick reference and getting started guide for the Purchase Order drop-in.
---

# Purchase Order Quick Start

Get started with the Purchase Order drop-in to enable purchase order approval workflows in your B2B storefront.

## Quick example

The Purchase Order drop-in is included in the [Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce). This example shows the basic pattern:

```js
// 1. Import initializer (handles all setup)
import '../../scripts/initializers/purchase-order.js';

// 2. Import the container you need
import ApprovalRuleDetails from '@dropins/storefront-purchase-order/containers/ApprovalRuleDetails.js';

// 3. Import the provider
import { render as provider } from '@dropins/storefront-purchase-order/render.js';

// 4. Render in your block
export default async function decorate(block) {
  await provider.render(ApprovalRuleDetails, {
    // Configuration options - see Containers page
  })(block);
}
```

**New to drop-ins?** See the [Connect a drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/quick-start/) guide for complete step-by-step instructions.

## Quick reference

**Import paths:**

- Initializer: `import '../../scripts/initializers/purchase-order.js'`
- Containers: `import ContainerName from '@dropins/storefront-purchase-order/containers/ContainerName.js'`
- Provider: `import { render } from '@dropins/storefront-purchase-order/render.js'`

**Package:** `@dropins/storefront-purchase-order`

**Example container:** `ApprovalRuleDetails`

## Learn more

- [Containers](./containers/index.md) - Available UI components and configuration options
- [Initialization](./initialization.md) - Customize initializer settings and data models
- [Functions](./functions.md) - Control drop-in behavior programmatically
- [Events](./events.md) - Listen to and respond to drop-in state changes
- [Slots](./slots.md) - Extend containers with custom content
