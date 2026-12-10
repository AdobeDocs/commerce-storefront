---
title: Recommendations initialization
description: Configure the Recommendations drop-in with language definitions,
  custom data models, and drop-in-specific options.
---

# Recommendations initialization

The **Recommendations initializer** configures product recommendation features including personalized suggestions, frequently bought together, and related products. Use initialization to customize recommendation algorithms and data models.

## Configuration options

The following table describes the configuration options available for the **Recommendations** initializer:

| Parameter         | Type                                  | Req? | Description                                                                                                       |
| ----------------- | ------------------------------------- | ---- | ----------------------------------------------------------------------------------------------------------------- |
| `langDefinitions` | [`LangDefinitions`](#langdefinitions) | No   | Language definitions for internationalization (i18n). Override dictionary keys for localization or branding.      |
| `models`          | [`Record<string, any>`](#models)      | No   | Custom data models for type transformations. Extend or modify default models with custom fields and transformers. |

## Default configuration

The initializer runs with these defaults when no configuration is provided:

**scripts/initializers/recommendations.js**

```javascript
import { initializers } from '@dropins/tools/initializer.js';
import { initialize } from '@dropins/storefront-recommendations';

// All configuration options are optional
await initializers.mountImmediately(initialize, {
  langDefinitions: {}, // Uses built-in English strings
  models: {}, // Uses default data models
  
});
```

## Language definitions

Override dictionary keys for localization or branding. The `langDefinitions` object maps locale keys to custom strings that override default text for the drop-in.

**scripts/initializers/recommendations.js**

```javascript
import { initializers } from '@dropins/tools/initializer.js';
import { initialize } from '@dropins/storefront-recommendations';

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

For complete dictionary customization including all available keys and multi-language support, see the [Recommendations Dictionary](./dictionary.md) page.

## Customizing data models

Extend or transform data models by providing custom transformer functions. Use the `models` option to add custom fields or modify existing data structures returned from the backend.

### Available models

The following models can be customized through the `models` configuration option:

| Model                                                 | Description                                                                                                                                                                                           |
| ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`RecommendationUnitModel`](#recommendationunitmodel) | Transforms recommendation data from Adobe Sensei including product suggestions, recommendation types, and tracking identifiers. Use this to add custom fields or modify recommendation display logic. |

The following example shows how to customize the `RecommendationUnitModel` model for the **Recommendations** drop-in:

**scripts/initializers/recommendations.js**

```javascript
import { initializers } from '@dropins/tools/initializer.js';
import { initialize } from '@dropins/storefront-recommendations';

const models = {
  RecommendationUnitModel: {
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

### models

Maps model names to transformer functions. Each transformer receives data from GraphQL and returns a modified or extended version. Use the `Model<T>` type from `@dropins/tools` to create type-safe transformers.

```typescript
models?: {
  [modelName: string]: Model<any>;
};
```

## Model definitions

The following TypeScript definitions show the structure of each customizable model:

### RecommendationUnitModel

```typescript
export interface RecommendationUnitModel {
  displayOrder: number;
  pageType: PageType;
  title: string;
  items: Item[];
  totalProducts: number;
  typeId: string;
  unitId: string;
  unitName: string;
  label: string;
}
```
