---
title: Personalization initialization
description: Configure the Personalization drop-in with language definitions,
  custom data models, and drop-in-specific options.
---

# Personalization initialization

The **Personalization initializer** configures personalization features including user preferences, behavioral tracking, and content customization. Use initialization to customize personalization data models and enhance user experience.

## Configuration options

The following table describes the configuration options available for the **Personalization** initializer:

| Parameter         | Type                                  | Req? | Description                                                                                                  |
| ----------------- | ------------------------------------- | ---- | ------------------------------------------------------------------------------------------------------------ |
| `langDefinitions` | [`LangDefinitions`](#langdefinitions) | No   | Language definitions for internationalization (i18n). Override dictionary keys for localization or branding. |

## Default configuration

The initializer runs with these defaults when no configuration is provided:

**scripts/initializers/personalization.js**

```javascript
import { initializers } from '@dropins/tools/initializer.js';
import { initialize } from '@dropins/storefront-personalization';

// All configuration options are optional
await initializers.mountImmediately(initialize, {
  langDefinitions: {}, // Uses built-in English strings
  models: {}, // Uses default data models
  
});
```

## Language definitions

Override dictionary keys for localization or branding. The `langDefinitions` object maps locale keys to custom strings that override default text for the drop-in.

**scripts/initializers/personalization.js**

```javascript
import { initializers } from '@dropins/tools/initializer.js';
import { initialize } from '@dropins/storefront-personalization';

const customStrings = {
  'AddToCart': 'Add to Bag',
  'Checkout': 'Complete Purchase',
  'Price': 'Cost',
};

const langDefinitions = {
  default: customStrings,
};

await initializers.mountImmediately(initialize, { langDefinitions });
```

<InlineAlert slots="heading, text1" variant="info" />

### Tip

For complete dictionary customization including all available keys and multi-language support, see the [Personalization Dictionary](./dictionary.md) page.

## Customizing data models

Extend or transform data models by providing custom transformer functions. Use the `models` option to add custom fields or modify existing data structures returned from the backend.

### Available models

The following models can be customized through the `models` configuration option:

<InlineAlert slots="heading, text1" variant="info" />

### Note

No customizable models are available for this drop-in.

The following example shows how to customize the `CustomModel` model for the **Personalization** drop-in:

**scripts/initializers/personalization.js**

```javascript
import { initializers } from '@dropins/tools/initializer.js';
import { initialize } from '@dropins/storefront-personalization';

const models = {
  CustomModel: {
    transformer: (data) => ({
      // Add custom fields from backend data
      customField: data?.custom_field,
      promotionBadge: data?.promotion?.label,
      // Transform existing fields
      displayPrice: data?.price?.value ? `${data.price.value}` : 'N/A',
    }),
  },
};

await initializers.mountImmediately(initialize, { models });
```

## Configuration types

The following TypeScript definitions show the structure of each configuration object:

### langDefinitions

Maps locale identifiers to dictionaries of key-value pairs. The `default` locale is used as the fallback when no specific locale matches. Each dictionary key corresponds to a text string used in the drop-in UI.

```typescript
langDefinitions?: {
  [locale: string]: {
    [key: string]: string;
  };
};
```
