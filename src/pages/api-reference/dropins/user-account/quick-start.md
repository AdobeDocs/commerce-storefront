---
title: User Account Quick Start
description: Quick reference and getting started guide for the User Account drop-in.
---

# User Account Quick Start

The User Account drop-in provides a complete customer account management experience with containers for viewing orders, managing addresses and stored payment methods, updating personal information, and changing passwords.

## Quick example

The User Account drop-in is included in the [Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce). This example shows the basic pattern:

```js
// 1. Import initializer (handles all setup)
import '../../scripts/initializers/account.js';

// 2. Import the container you need
import AddressForm from '@dropins/storefront-account/containers/AddressForm.js';

// 3. Import the provider
import { render as provider } from '@dropins/storefront-account/render.js';

// 4. Render in your block
export default async function decorate(block) {
  await provider.render(AddressForm, {
    // Configuration options - see Containers page
  })(block);
}
```

**New to drop-ins?** See the [Connect a drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/quick-start/) guide for complete step-by-step instructions.

## Quick reference

**Import paths:**

- Initializer: `import '../../scripts/initializers/account.js'`
- Containers: `import ContainerName from '@dropins/storefront-account/containers/ContainerName.js'`
- Provider: `import { render } from '@dropins/storefront-account/render.js'`

**Package:** `@dropins/storefront-account`

**Example container:** `AddressForm`

## Learn more

- [Containers](./containers/index.md) - Available UI components and configuration options
- [Initialization](./initialization.md) - Customize initializer settings and data models
- [Functions](./functions.md) - Control drop-in behavior programmatically
- [Events](./events.md) - Listen to and respond to drop-in state changes
- [Slots](./slots.md) - Extend containers with custom content
