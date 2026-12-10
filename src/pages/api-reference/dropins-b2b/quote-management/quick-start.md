---
title: Quote Management Quick Start
description: Quick reference and getting started guide for the Quote Management drop-in.
---

# Quote Management Quick Start

Get started with the Quote Management drop-in to enable B2B quote negotiation and management in your storefront.

## Quick example

The Quote Management drop-in is included in the [Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce). This example shows the basic pattern:

```js
// 1. Import initializer (handles all setup)
import '../../scripts/initializers/quote-management.js';

// 2. Import the container you need
import ItemsQuoted from '@dropins/storefront-quote-management/containers/ItemsQuoted.js';

// 3. Import the provider
import { render as provider } from '@dropins/storefront-quote-management/render.js';

// 4. Render in your block
export default async function decorate(block) {
  await provider.render(ItemsQuoted, {
    // Configuration options - see Containers page
  })(block);
}
```

**New to drop-ins?** See the [Connect a drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/quick-start/) guide for complete step-by-step instructions.

## Quick reference

**Import paths:**

- Initializer: `import '../../scripts/initializers/quote-management.js'`
- Containers: `import ContainerName from '@dropins/storefront-quote-management/containers/ContainerName.js'`
- Provider: `import { render } from '@dropins/storefront-quote-management/render.js'`

**Package:** `@dropins/storefront-quote-management`

**Example container:** `ItemsQuoted`

## Learn more

- [Containers](./containers/index.md) - Available UI components and configuration options
- [Initialization](./initialization.md) - Customize initializer settings and data models
- [Functions](./functions.md) - Control drop-in behavior programmatically
- [Events](./events.md) - Listen to and respond to drop-in state changes
- [Slots](./slots.md) - Extend containers with custom content
