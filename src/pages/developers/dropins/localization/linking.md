---
title: Localizing links
description: Learn how to programmatically manage localized links in the boilerplate.
---

# Localizing links

The storefront automatically adjusts internal links for [multiple stores and languages](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/multistore-setup/), so shoppers stay in their chosen locale as they navigate.

<InlineAlert slots="heading, text1" variant="info" />

### Note

For a summary of link localization and using `#nolocal` in store switchers, see [Commerce localization tasks - Link localization](./commerce-tasks.md#link-localization).

## decorateLinks

The `decorateLinks` function automatically prepends all content links with the root path for each language. This ensures users stay within their current locale as they navigate the site.

**Overview:**

- On `/en-ca/` pages: `/products/` becomes `/en-ca/products/`
- On `/fr/` pages: `/products/` becomes `/fr/products/`
- Links with `#nolocal` hash are not modified (useful for store switcher links)

The Commerce Boilerplate enables this function by default via `scripts/script.js`.

```js
import { decorateLinks } from './commerce.js`

/**
 * Decorates the main element.
 * @param {Element} main The main element
 */
export function decorateMain(main) {
  decorateLinks(main); // enables localization of links
  decorateButtons(main);
  decorateIcons(main);
  buildAutoBlocks(main);
  decorateSections(main);
  decorateBlocks(main);
}
```

## rootLink

The `rootLink` function prepends the appropriate language root path to a given link. Use it within a block to localize links from a drop-in for loading scripts, styles, or links to other pages within a drop-in. This approach ensures consistency across languages and store views.

```js
import { rootLink } from '../../scripts/commerce.js';

export async function decorateMyBlock(block) {
  const atag = document.createElement('a');
  atag.innerText = 'My Link';
  atag.href = rootLink('/my-path'); // returns the localized url for '/my-path'
  // ...
}
```
