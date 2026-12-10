---
title: Build custom features
description: Build a storefront feature inside a custom commerce block by
  composing an existing drop-in's data and components, without creating a new
  drop-in.
---

# Build custom features

You don't have to wait for Adobe to ship a feature you need, and you don't have to build a new drop-in to get it. When no existing drop-in container covers a feature, compose that drop-in's data and components directly inside a custom commerce block instead.

<InlineAlert slots="heading, text1" variant="info" />

### Note

This page assumes you already know how Edge Delivery Services loads a block, including the file conventions and `decorate()` function a custom commerce block builds on, and that you've already tried wiring in a drop-in's pre-built container. The examples use the shared `CS_FETCH_GRAPHQL` instance and the `@dropins/tools` component provider, which your storefront includes by default.

## The drop-in is your starting point

A drop-in is more than a pre-built container. It's an installed package that bundles the parts you build features from: containers, slots, API functions, and events. Its containers render with shared SDK components from `@dropins/tools`, the same components you can render in your own block. Pull only the parts you need into a custom commerce block, and ship the block as a new storefront feature.

![A drop-in and the shared SDK give you reusable parts. You compose the ones you need into a custom commerce block, which ships as a new storefront feature such as Product Compare.](../images/c42e564acb71-diagram.png)

A drop-in and the shared SDK give you reusable parts. You compose the ones you need into a custom commerce block, which ships as a new storefront feature such as Product Compare.

## Get data, render UI, and coordinate blocks

A custom commerce block is built from three parts: the data it gets, the UI it renders, and the events it uses to coordinate with other blocks. For both the data and the UI, lean on what the drop-in provides and write your own code only when it doesn't cover your case, so you own and maintain less.

Those two choices form a spectrum of ownership, from leaning on the drop-in for both down to writing everything yourself:

| Ownership (effort) | Get data               | Render UI       |
| ------------------ | ---------------------- | --------------- |
| **Least**          | Drop-in API function   | SDK component   |
| **Some**           | Drop-in API function   | Your own markup |
| **Most**           | Your own GraphQL query | Your own markup |

![How a custom commerce block gets data, renders UI, and coordinates with other blocks.](../images/e51a6ef0a56c-diagram.png)

How a custom commerce block gets data, renders UI, and coordinates with other blocks.

### Get data

You have two ways to get data, and each one also decides who shapes the raw GraphQL response into the fields your block renders. Most of the time, let a drop-in's API function fetch and shape it for you. When no drop-in exposes the field you need, write your own query and shape the response yourself.

#### Call a drop-in API function

To find the function to call from `api.js`, check the drop-in's Functions reference page, such as [Product Discovery Functions](../../api-reference/dropins/product-discovery/functions.md), after locating the drop-in in the [drop-in list](../dropins/index.md#available-drop-ins):

```javascript
import { search } from '@dropins/storefront-product-discovery/api.js';

const { items } = await search({ phrase: 'hoodie', pageSize: 6 });
// items already have a predictable shape: price, images, and attributes normalized
```

It's the same function the drop-in's own containers use, so you write and maintain no query:

- The drop-in owns the GraphQL, its variables, and its versioning.
- A transformer runs on every raw response, so you get products in a stable, predictable shape instead of parsing raw GraphQL.
- Filtering and paging behavior stays consistent with the rest of the storefront.

#### Write your own GraphQL query

When the schema has the field you need but no drop-in exposes it, a block is just JavaScript, so you can query GraphQL directly. Use the shared `CS_FETCH_GRAPHQL` instance from `scripts/commerce.js` rather than the browser's `fetch`, so you don't re-implement the endpoint URL, store-context headers, authentication token, and cache-busting that every catalog request needs:

```javascript
// blocks/your-block/your-block.js
import { CS_FETCH_GRAPHQL } from '../../scripts/commerce.js';

const PRODUCT_COMPARE_QUERY = `query CompareProducts($phrase: String!, $filter: [SearchClauseInput!]) {
  productSearch(phrase: $phrase, filter: $filter) {
    items {
      productView {
        sku
        name
        urlKey
        images { url label }
        attributes { name label value }
        ... on SimpleProductView {
          price { final { amount { value currency } } }
        }
      }
    }
  }
}`;

// Store context, auth token, and customer group for pricing are already wired
const { data } = await CS_FETCH_GRAPHQL.fetchGraphQl(PRODUCT_COMPARE_QUERY, {
  variables: { phrase: '', filter: [{ attribute: 'sku', in: skus }] },
});
const products = data?.productSearch?.items?.map((item) => item.productView) ?? [];
```

The trade-off is that you own the raw response shape: results come back nested under `items[].productView`, with prices split across `SimpleProductView` and `ComplexProductView`.

<InlineAlert slots="heading, text1, text2" variant="info" />

### When composition isn't enough

If your own query still can't reach the data, the field lives past what this page's pattern covers:

- The drop-in has the data but its payload omits the field — [extend the data payload](../dropins/extending.md#extend-the-data-payload-for-the-drop-in).
- The field isn't in the schema at all — extend the schema with [App Builder](https://developer.adobe.com/commerce/extensibility/).
- The feature needs its own persistent state or data model — it has outgrown composition, so [extend or create a drop-in](../dropins/extend-or-create.md).

### Render UI

You have two ways to render UI, depending on coverage. Most of the time, reuse a shared SDK component. When no component fits the piece you need, build that markup yourself. A single block usually does both, mounting components into markup it authored.

#### Reuse an SDK component

Render shared SDK components, such as `Button`, `Icon`, `Image`, and `PriceRange`, from `@dropins/tools/components.js` through a provider. These components are the same ones drop-in containers use, so instead of restyling pricing or re-optimizing images manually, you render the real component into your own markup:

```javascript
import { PriceRange, Image, provider as UI } from '@dropins/tools/components.js';

await UI.render(PriceRange, { currency: 'USD', amount })(priceEl);
await UI.render(Image, { src, alt, params: { width: 400, height: 400 } })(imgEl);
```

Components inherit the storefront's design tokens, so your block matches the rest of the site without you copying styles. They also carry correctness you'd otherwise re-solve, with **accessibility included by design rather than added later:**

- `PriceRange` handles currency and locale formatting, sale-versus-regular price display, and range calculations.
- `Image` produces Adobe Experience Manager Assets-optimized URLs and lazy loading.

See the [`.render()` reference](../../api-reference/sdk/reference/render.md) for how the provider mounts a component into a DOM node, and the [component overview](../../api-reference/sdk/components/index.md) for the full set.

#### Build your own markup

When no SDK component covers a piece of your UI, a block is just JavaScript and CSS, so you build the DOM yourself. This is the render-side counterpart to writing your own GraphQL query: full control, and you own the result. Reach for it only for the parts no component provides, such as the layout and wrappers your components mount into:

```javascript
// blocks/product-compare/product-compare.js
// A <th> only parses inside a table, so wrap the markup in one, then read the
// <th> back out and mount SDK components into the wrappers you created.
const frag = document.createRange().createContextualFragment(`
  <table><thead><tr>
    <th>
      <div class="product-compare__remove"></div>
      <a></a>
      <div class="product-compare__price"></div>
    </th>
  </tr></thead></table>
`);
const th = frag.querySelector('th');
const imgLink = th.querySelector('a');
const priceWrap = th.querySelector('.product-compare__price');
const removeWrap = th.querySelector('.product-compare__remove');
// imgLink, priceWrap, and removeWrap are now ready for UI.render(...)
```

Style your own markup against the same [shared design tokens](../dropins/styling/index.md#design-tokens-reference) the SDK components use, such as `--spacing-big` and `--spacing-medium`, so hand-built parts still match the rest of the storefront.

### Coordinate blocks

Emit and listen for events with `@dropins/tools/event-bus.js` so your block and other blocks on the page can coordinate without importing each other:

```javascript
import { events } from '@dropins/tools/event-bus.js';

events.emit('compare/products', { sku: 'MH01-XS-Black' });
```

Choose your own event name for a block-to-block signal that no drop-in emits yet. See [Events](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/events/) for the shared naming conventions.

## Walkthrough: Product comparison

The product comparison feature shows up to three products side by side, plus a persistent tray that collects the products a shopper picks while browsing. No drop-in container covers it, so you build it with the drop-in for both data and UI: the Product Discovery drop-in's [`search`](../../api-reference/dropins/product-discovery/functions.md) for data and SDK components for UI, leaving you just the feature-specific logic.

The steps below build it as two custom commerce blocks that coordinate only through the event bus, `product-compare` for the table and `product-compare-bar` for the tray:

```plaintext
blocks/
  product-compare/
    product-compare.js
    product-compare.css
    README.md
  product-compare-bar/
    product-compare-bar.js
    product-compare-bar.css
    README.md
```

Those two blocks produce the comparison table this walkthrough builds toward:

![Compare Products page showing an Adobe pattern hoodie, a Pride at Adobe t-shirt, and an Adobe Life tee side by side](../images/8b194fec166e-product-comparison-page.png)

The rendered product-compare table, comparing an Adobe pattern hoodie, a Pride at Adobe t-shirt, and an Adobe Life tee

### Steps

Each step maps to one reusable pattern:

| Step                                                      | Pattern to reuse                          | Uses                            |
| --------------------------------------------------------- | ----------------------------------------- | ------------------------------- |
| 1. [Fetch data](#fetch-data-using-a-drop-in-api-function) | Call a drop-in API with a filter          | `search()`                      |
| 2. [Render columns](#render-the-ui-with-sdk-components)   | Mount SDK components into your markup     | `Image`, `PriceRange`, `Button` |
| 3. [Build rows](#build-the-comparison-rows)               | Hand-build what no component covers       | your own DOM                    |
| 4. [Coordinate](#coordinate-blocks-with-the-event-bus)    | Signal other blocks through an event      | `compare/products`              |
| 5. [Store state](#store-state-in-the-url)                 | Keep shareable state in the URL           | `?compare=`                     |
| 6. [Wire it up](#wire-it-together)                        | Parse config, orchestrate in `decorate()` | `readBlockConfig()`             |

### Fetch data using a drop-in API function

To look up the exact products a shopper picked, call `search()` with a `sku` filter:

```javascript
// blocks/product-compare/product-compare.js
import { search } from '@dropins/storefront-product-discovery/api.js';

async function fetchProductsBySkus(skus, searchFilters = []) {
  const result = await search(
    { filter: [{ attribute: 'sku', in: skus }, ...searchFilters], pageSize: skus.length },
    { scope: 'product-compare-lookup' },
  );
  return result?.items ?? [];
}
```

The `searchFilters` argument carries the block's author-configured `filter` option into this same query, so the SKU lookup enforces the same eligibility rule as the rest of the block, even when a shopper edits the `?compare=` URL directly.

### Render the UI with SDK components

For each product column, mount `Image` and `PriceRange`, plus a `Button` for the remove action:

```javascript
// blocks/product-compare/product-compare.js
import {
  Button, Icon, Image, PriceRange, provider as UI,
} from '@dropins/tools/components.js';
import { h } from '@dropins/tools/preact.js';

const image = product.images[0];
await UI.render(Image, {
  src: image.url, alt: image.label || product.name, loading: 'lazy', params: { width: 400, height: 400 },
})(imgWrap);
await UI.render(PriceRange, { display: 'from to', minimumAmount, maximumAmount, currency })(priceWrap);
await UI.render(Button, {
  icon: h(Icon, { source: 'Close' }),
  variant: 'tertiary',
  'aria-label': `Remove ${product.name}`,
  onClick: () => removeProductColumn(block, product.sku),
})(removeWrap);
```

Write your block's own CSS against the same [shared design tokens](../dropins/styling/index.md#design-tokens-reference) the SDK components use, such as `--spacing-big` and `--spacing-medium`, so the table and tray appear integrated with the rest of the page.

### Build the comparison rows

Those columns are the table header, one per product. The comparison itself is the table body: one row per attribute, with the attribute's label first, then each product's value. Use the author-configured `attributes` option to choose and order the rows, or fall back to every attribute the products expose:

```javascript
// blocks/product-compare/product-compare.js
// allowedAttrs comes from the author's `attributes` option, or null to show all.
const attributeNames = allowedAttrs
  ?? [...new Set(products.flatMap((p) => (p.attributes ?? []).map((a) => a.name)))];

attributeNames.forEach((name) => {
  const cells = products.map((p) => p.attributes?.find((a) => a.name === name));
  if (cells.every((attr) => !attr?.value)) return; // skip rows no product fills

  const row = document.createElement('tr');
  const th = document.createElement('th');
  th.scope = 'row';
  th.textContent = cells.find(Boolean)?.label ?? name;
  row.append(th);
  cells.forEach((attr) => {
    const td = document.createElement('td');
    td.textContent = attr?.value || '--';
    row.append(td);
  });
  tbody.append(row);
});
```

If the SKU lookup returns no products, render a short empty-state message instead of an empty table.

### Coordinate blocks with the event bus

The Compare button is often added through a slot on an existing drop-in container, such as the `ProductActions` slot on the product-discovery `SearchResults` container, rather than in a custom commerce block. See [Slots](../dropins/slots.md) for slot mechanics. Either way, the product list page and the tray only agree on an event name and a payload shape:

```javascript
// blocks/product-list-page/product-list-page.js
import SearchResults from '@dropins/storefront-product-discovery/containers/SearchResults.js';
import { render as provider } from '@dropins/storefront-product-discovery/render.js';
import { Button, Icon, provider as UI } from '@dropins/tools/components.js';
import { events } from '@dropins/tools/event-bus.js';

const getCompareButton = (product) => {
  const productName = product.name || product.sku;
  const wrap = document.createElement('div');
  wrap.className = 'product-discovery-product-actions__compare';
  // The entire integration: emit the event, let product-compare-bar react.
  UI.render(Button, {
    icon: Icon({ source: 'Bulk' }),
    'aria-label': `${labels.Global?.Compare ?? 'Compare'} ${productName}`,
    variant: 'tertiary',
    onClick: () => events.emit('compare/products', {
      sku: product.sku,
      img: product.images?.[0]?.url ?? '',
      name: productName,
    }),
  })(wrap);
  return wrap;
};

// Render the drop-in's SearchResults container and hook the button into its
// ProductActions slot. Containers render through the drop-in's own `provider`;
// shared components like Button render through the tools `UI` provider.
provider.render(SearchResults, {
  slots: {
    ProductActions: (ctx) => {
      const actionsWrapper = document.createElement('div');
      // getAddToCartButton is the block's existing helper; keep it so Compare
      // sits alongside Add to Cart instead of replacing it.
      actionsWrapper.appendChild(getAddToCartButton(ctx.product));
      actionsWrapper.appendChild(getCompareButton(ctx.product));
      ctx.replaceWith(actionsWrapper);
    },
  },
})($productList);
```

```javascript
// blocks/product-compare-bar/product-compare-bar.js
import { events } from '@dropins/tools/event-bus.js';

events.on('compare/products', ({ sku, img, name } = {}) => {
  if (!sku) return;
  const idx = products.findIndex((p) => p.sku === sku);
  if (idx !== -1) {
    products.splice(idx, 1);
  } else if (products.length < MAX_PRODUCTS) {
    products.push({ sku, img, name });
  }
  render();
});
```

Emitting `compare/products` again for a SKU already in the tray removes it, so the same Compare button can add or remove a product without tracking its own state.

The tray's own Compare button is a link to the comparison page, carrying the collected SKUs in the `?compare=` parameter that the `product-compare` block reads in the next step:

```javascript
// blocks/product-compare-bar/product-compare-bar.js — inside render()
const skus = products.map((p) => p.sku).join(',');
await UI.render(Button, {
  children: 'Compare',
  href: skus ? `${comparePage}?compare=${skus}` : undefined,
  variant: 'primary',
  disabled: !skus,
})(compareBtnWrap);
```

`comparePage` comes from the tray block's author-configured `page` option.

![Apparel product list page with an Adobe pattern hoodie, a Pride at Adobe t-shirt, and an Adobe Life tee flagged for comparison, showing the persistent tray at the bottom of the page with Compare and Clear All buttons](../images/632fd55e0e4a-product-bar-page.png)

The product-compare-bar tray collecting products a shopper flags for comparison from a product list page

### Store state in the URL

The comparison table's state is the list of SKUs to compare, so it needs no drop-in or `localStorage`. Reading and writing that state to a URL query parameter means shoppers can share or bookmark the comparison page:

```javascript
// blocks/product-compare/product-compare.js
const skus = (new URLSearchParams(window.location.search).get('compare') ?? '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)
  .slice(0, MAX_PRODUCTS);

// After adding or removing a product:
const url = new URL(window.location.href);
url.searchParams.set('compare', updatedSkus.join(','));
window.history.replaceState({}, '', url);
```

Reloading the page, sharing its URL, or bookmarking it now reproduces the same comparison, since every selection lives in the `?compare=` parameter.

### Wire it together

`decorate()` is the entry point Edge Delivery Services calls for each block. For `product-compare`, it reads the author options and the SKUs from the URL, fetches the products, then renders the table from the pieces above:

```javascript
// blocks/product-compare/product-compare.js
import { readBlockConfig } from '../../scripts/aem.js';

export default async function decorate(block) {
  const config = readBlockConfig(block); // author options, as text

  // readBlockConfig returns each option as a string, so parse them into the
  // shapes the block uses: an attribute-name list, and search-clause objects.
  const allowedAttrs = config.attributes
    ? config.attributes.split(',').map((s) => s.trim()).filter(Boolean)
    : null;
  const searchFilters = config.filter // each entry is "attribute:value"
    ? config.filter.split(',').flatMap((pair) => {
      const i = pair.indexOf(':');
      if (i === -1) return [];
      const attribute = pair.slice(0, i).trim();
      const value = pair.slice(i + 1).trim();
      return attribute && value ? [{ attribute, in: [value] }] : [];
    })
    : [];

  const skus = readSkusFromUrl(); // from the ?compare= parameter
  const products = await fetchProductsBySkus(skus, searchFilters);

  if (!products.length) {
    block.textContent = 'No products to compare.';
    return;
  }

  renderColumns(block, products);                      // Render the UI with SDK components
  renderComparisonRows(block, products, allowedAttrs); // Build the comparison rows
}
```

Because `readBlockConfig()` returns each option as text, `decorate()` first parses `attributes` into a list and `filter` into search clauses before passing them on. The helpers map to the tasks above: `fetchProductsBySkus` fetches data, `renderColumns` renders the product columns, `renderComparisonRows` builds the comparison rows, and `readSkusFromUrl` reads the `?compare=` parameter.

### Author-facing configuration

Both blocks in this example use `readBlockConfig()` for author-facing options:

- An `attributes` key listing which product attributes appear as comparison rows, as comma-separated names.
- A `filter` key restricting which products are eligible for comparison, as comma-separated `attribute:value` pairs.
- A `page` key on the tray block pointing to the comparison page.

For the configuration patterns behind these options, see [Customize blocks](./customize-blocks.md). A content author places each block by adding a table with its name to a document, so placing or moving a block never requires a code change. See [Block tables](../../authors/authoring/block-tables.md) for how those tables work.

![Document table naming the product-list-page block with a urlPath of apparel, and the product-compare-bar block with a page of /product-compare](../images/120aad13fb1c-product-comparison-tables.png)

An author-created block table setting the product-compare-bar block's page option

![Document table naming the product-compare block with an attributes row of weight and an empty filter row](../images/013f704fe2fa-product-compare-block-table.png)

The product-compare block's own table, setting its attributes and filter options on the comparison page

## Best practices

- **Name events `noun/verb`.** Follow the convention drop-in events already use, such as `cart/updated` and `search/result`, so another developer can tell what your custom event does without reading its source.
- **Make events shareable.** Design the event so any block with a matching trigger can emit it, not just the one you're building. A comparison tray listening for `compare/products` can respond to that same event from a product list page, search results, or a carousel, without a separate integration for each.
- **Reuse existing state.** Before adding `localStorage` or a new global variable, check whether the URL or an event's last payload (`events.lastPayload()`) already has what you need.
- **Handle loading and errors.** A drop-in container already renders a fallback when its data fetch fails, but your block calls the same API function directly, so it needs its own `catch` and an empty-results message.
- **Enforce eligibility server-side.** When an author option restricts which products qualify, carry that filter into every query the block runs, including direct SKU lookups. A shopper can edit values in the URL, so a rule enforced only in the UI is no rule at all.
- **Track the drop-in's releases.** You depend on functions the drop-in owns, so watch its release notes for changes to the signatures and payloads you call.
