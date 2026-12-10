---
title: Company Switcher Quick Start
description: Quick reference and getting started guide for the Company Switcher drop-in.
---

# Company Switcher Quick Start

Get started with the Company Switcher drop-in to enable multi-company context switching for B2B users.

## Quick example

The Company Switcher drop-in is included in the [Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce). This example shows the basic pattern:

```js
// 1. Import initializer (handles all setup)
import '../../scripts/initializers/company-switcher.js';

// 2. Import the container you need
import CompanySwitcher from '@dropins/storefront-company-switcher/containers/CompanySwitcher.js';

// 3. Import the provider
import { render as provider } from '@dropins/storefront-company-switcher/render.js';

// 4. Render in your block
export default async function decorate(block) {
  await provider.render(CompanySwitcher, {
    // Configuration options - see Containers page
  })(block);
}
```

**New to drop-ins?** See the [Connect a drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/quick-start/) guide for complete step-by-step instructions.

## Quick reference

**Import paths:**

- Initializer: `import '../../scripts/initializers/company-switcher.js'`
- Containers: `import ContainerName from '@dropins/storefront-company-switcher/containers/ContainerName.js'`
- Provider: `import { render } from '@dropins/storefront-company-switcher/render.js'`

**Package:** `@dropins/storefront-company-switcher`

**Example container:** `CompanySwitcher`

## Learn more

- [Containers](./containers/index.md) - Available UI components and configuration options
- [Initialization](./initialization.md) - Customize initializer settings and data models
- [Functions](./functions.md) - Control drop-in behavior programmatically
- [Events](./events.md) - Listen to and respond to drop-in state changes
- [Slots](./slots.md) - Extend containers with custom content
