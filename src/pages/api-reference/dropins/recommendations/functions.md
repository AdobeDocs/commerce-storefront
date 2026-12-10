---
title: Recommendations Functions
description: API functions provided by the Recommendations drop-in for
  programmatic control and customization.
---

# Recommendations Functions

The Recommendations drop-in provides API functions that enable you to programmatically control behavior, fetch data, and integrate with Adobe Commerce backend services.

| Function                                                          | Description                                                                                                             |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| [`getRecommendationsByUnitIds`](#getrecommendationsbyunitids)     | Retrieves product recommendations for one or more preconfigured recommendation units, selected by unit ID.              |
| [`getRecommendationsByUnits`](#getrecommendationsbyunits)         | Retrieves product recommendations for one or more preconfigured recommendation units, selected by unit ID or label.     |
| [`publishRecsItemAddToCartClick`](#publishrecsitemaddtocartclick) | Publishes an event when a user adds a recommended product to their cart, used for tracking recommendation performance.. |

## getRecommendationsByUnitIds

The `getRecommendationsByUnitIds` function retrieves product recommendations based on various parameters such as current SKU, recommendation ID, and user history. It calls the [recommendationsByUnitIds](https://developer.adobe.com/commerce/services/reference/graphql/#recommendationsbyunitids) GraphQL query and transforms the response into a standardized format.

```ts
const getRecommendationsByUnitIds = async (
  params: GetRecommendationsProps
): Promise<RecommendationUnitModel[] | null>
```

| Parameter | Type                      | Req? | Description                                                                                                                                                                                                                                                                  |
| --------- | ------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `params`  | `GetRecommendationsProps` | Yes  | Parameters for retrieving recommendations including \`pageType\` (where recommendations are shown), \`currentSku\` (product being viewed), \`cartSkus\` (items in cart), \`userPurchaseHistory\` (previous purchases), and \`userViewHistory\` (previously viewed products). |

### Events

Emits the [`recommendations/data`](./events.md#recommendationsdata-emits-and-listens) event with the transformed recommendations data as the payload.

### Returns

Returns an array of [`RecommendationUnitModel`](#recommendationunitmodel) objects or `null`.

### Events

Emits the [`recommendations/data`](./events.md#recommendationsdata-emits-and-listens) event with the transformed recommendations data as the payload.

### Returns

Returns an array of [`RecommendationUnitModel`](#recommendationunitmodel) objects or `null`.

## getRecommendationsByUnits

The `getRecommendationsByUnits` function extends [`getRecommendationsByUnitIds`](#getrecommendationsbyunitids) by also accepting `labels`, so recommendation units can be selected by unit ID or label.

```ts
const getrecommendationsByUnits = async (
  params: RecommendationsByUnitsProps
): Promise<RecommendationUnitModel[] | null>
```

| Parameter | Type                             | Req? | Description                                                                                                                                                                                                                                                            |
| --------- | -------------------------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `params`  | `GetRecommendationsByUnitsProps` | Yes  | Parameters for retrieving recommendations. Includes `selector` (required, an object with `unitIds` and/or `labels` that identifies the units to fetch) and optional context: `currentSku`, `cartSkus`, `userPurchaseHistory`, `userViewHistory`, and `currentProduct`. |

### Events

Emits the [`recommendations/data`](./events.md#recommendationsdata-emits-and-listens) event with the transformed recommendations data as the payload.

### Returns

Returns an array of [`RecommendationUnitModel`](#recommendationunitmodel) objects or `null`.

## publishRecsItemAddToCartClick

The `publishRecsItemAddToCartClick` function publishes an event when a user adds a recommended product to their cart, used for tracking recommendation performance.

```ts
const publishRecsItemAddToCartClick = async (
  params: PublishParams
): any
```

| Parameter | Type            | Req? | Description                                                                                                         |
| --------- | --------------- | ---- | ------------------------------------------------------------------------------------------------------------------- |
| `params`  | `PublishParams` | Yes  | Parameters for the add-to-cart event including the recommended product details and recommendation unit information. |

### Examples

From product recommendations block:

```js
import { publishRecsItemAddToCartClick } from '@dropins/storefront-recommendations/api';

publishRecsItemAddToCartClick({
  recommendationUnit,
  pagePlacement: 'product-list',
  yOffsetTop: addToCart.getBoundingClientRect().top ?? 0,
  yOffsetBottom:
  addToCart.getBoundingClientRect().bottom ?? 0,
  productId: ctx.index,
})
```

### Events

Does not emit any drop-in events.

### Returns

Returns `void`.

## Data Models

The following data models are used by functions in this drop-in.

### RecommendationUnitModel

The `RecommendationUnitModel` object is returned by the following functions: [`getRecommendationsByUnitIds`](#getrecommendationsbyunitids), [`getRecommendationsByUnits`](#getrecommendationsbyunits).

```ts
interface RecommendationUnitModel {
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
