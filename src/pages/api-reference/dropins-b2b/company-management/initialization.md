---
title: Company Management initialization
description: Configure the Company Management drop-in with language definitions,
  custom data models, and drop-in-specific options.
---

# Company Management initialization

The **Company Management initializer** configures the drop-in for managing company accounts, organizational structures, user roles, and permissions. Use initialization to customize how company data is displayed and enable internationalization for multi-language B2B storefronts.

## Basic initialization

Initialize the drop-in with default settings:

**scripts/initializers/company-management.js**

```javascript
import { initializers } from '@dropins/tools/initializer.js';
import { initialize } from '@dropins/storefront-company-management';

await initializers.mountImmediately(initialize, {});
```

<InlineAlert slots="heading, text1" variant="info" />

### Standard options

You can customize text and labels using the standard `langDefinitions` option. See other drop-in initialization pages for examples.
