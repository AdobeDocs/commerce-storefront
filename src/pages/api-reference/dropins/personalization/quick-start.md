---
title: Personalization Quick Start
description: Quick reference and getting started guide for the Personalization drop-in.
---

# Personalization Quick Start

The Personalization drop-in enables dynamic, AI-powered content recommendations based on real-time customer behavior and Adobe Experience Platform data.

## Quick example

The Personalization drop-in is included in the [Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce). This example shows the basic pattern:

```js
// 1. Import initializer (handles all setup)
import '../../scripts/initializers/personalization.js';

// 2. Import the container you need
import TargetedBlock from '@dropins/storefront-personalization/containers/TargetedBlock.js';

// 3. Import the provider
import { render as provider } from '@dropins/storefront-personalization/render.js';

// 4. Render in your block
export default async function decorate(block) {
  await provider.render(TargetedBlock, {
    // Configuration options - see Containers page
  })(block);
}
```

**New to drop-ins?** See the [Connect a drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/quick-start/) guide for complete step-by-step instructions.

## Quick reference

**Import paths:**

- Initializer: `import '../../scripts/initializers/personalization.js'`
- Containers: `import ContainerName from '@dropins/storefront-personalization/containers/ContainerName.js'`
- Provider: `import { render } from '@dropins/storefront-personalization/render.js'`

**Package:** `@dropins/storefront-personalization`

**Example container:** `TargetedBlock`

## Learn more

- [Containers](./containers/index.md) - Available UI components and configuration options
- [Initialization](./initialization.md) - Customize initializer settings and data models
- [Functions](./functions.md) - Control drop-in behavior programmatically
- [Events](./events.md) - Listen to and respond to drop-in state changes
- [Slots](./slots.md) - Extend containers with custom content
