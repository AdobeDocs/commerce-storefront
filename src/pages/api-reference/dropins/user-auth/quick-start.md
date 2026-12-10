---
title: User Auth Quick Start
description: Quick reference and getting started guide for the User Auth drop-in.
---

# User Auth Quick Start

The User Auth drop-in handles customer authentication flows including sign-in, account creation, password reset, and email confirmation with support for both guest and registered users.

## Quick example

The User Auth drop-in is included in the [Commerce boilerplate](https://github.com/hlxsites/aem-boilerplate-commerce). This example shows the basic pattern:

```js
// 1. Import initializer (handles all setup)
import '../../scripts/initializers/auth.js';

// 2. Import the container you need
import AuthCombine from '@dropins/storefront-auth/containers/AuthCombine.js';

// 3. Import the provider
import { render as provider } from '@dropins/storefront-auth/render.js';

// 4. Render in your block
export default async function decorate(block) {
  await provider.render(AuthCombine, {
    // Configuration options - see Containers page
  })(block);
}
```

**New to drop-ins?** See the [Connect a drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/quick-start/) guide for complete step-by-step instructions.

## Quick reference

**Import paths:**

- Initializer: `import '../../scripts/initializers/auth.js'`
- Containers: `import ContainerName from '@dropins/storefront-auth/containers/ContainerName.js'`
- Provider: `import { render } from '@dropins/storefront-auth/render.js'`

**Package:** `@dropins/storefront-auth`

**Example container:** `AuthCombine`

## Learn more

- [Containers](./containers/index.md) - Available UI components and configuration options
- [Initialization](./initialization.md) - Customize initializer settings and data models
- [Functions](./functions.md) - Control drop-in behavior programmatically
- [Events](./events.md) - Listen to and respond to drop-in state changes
- [Slots](./slots.md) - Extend containers with custom content
