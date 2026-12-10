---
title: Product Discovery Functions
description: API functions provided by the Product Discovery drop-in for
  programmatic control and customization.
---

# Product Discovery Functions

The Product Discovery drop-in provides API functions that enable you to programmatically control behavior, fetch data, and integrate with Adobe Commerce backend services.

| Function            | Description                                              |
| ------------------- | -------------------------------------------------------- |
| [`search`](#search) | Performs a product search using the provided parameters. |

## search

The `search` function performs a product search using the parameters you pass. It updates the search context and emits events consumed by containers such as `SearchResults`, `Facets`, `Pagination`, and `SortBy`.

Passing `null` as the `request` parameter clears the current search state and resets related containers.

```ts
const search = async (
  request: SearchVariables | null,
  options: SearchOptions = {}
): Promise<ProductSearchResult>
```

| Parameter | Type                      | Req? | Description                                                                                                                                                                                                                                   |
| --------- | ------------------------- | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `request` | `SearchVariables \| null` | Yes  | Search variables including \`phrase\` (search term), \`pageSize\` (results per page), \`currentPage\` (page number), \`filter\` (array of filter conditions), and \`sort\` (array of sort criteria). Pass \`null\` to clear the search state. |
| `options` | `SearchOptions`           | No   | Optional search configuration options.                                                                                                                                                                                                        |

### Events

Emits the [`search/loading`](./events.md#searchloading-emits-and-listens), [`search/result`](./events.md#searchresult-emits-and-listens), and [`search/error`](./events.md#searcherror-emits-and-listens) events during the search lifecycle to update containers with search state and results.

### Returns

Returns [`ProductSearchResult`](#productsearchresult).

## Data Models

The following data models are used by functions in this drop-in.

### ProductSearchResult

The `ProductSearchResult` object is returned by the following functions: [`search`](#search).

```ts
interface ProductSearchResult {
  facets: SearchFacet[];
  items: Product[];
  pageInfo: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    pageSize: number;
  };
  suggestions?: string[];
  totalCount: number;
  metadata?: {
    filterableAttributes: RefineOption[];
    sortableAttributes: RefineOption[];
  };
}
```
