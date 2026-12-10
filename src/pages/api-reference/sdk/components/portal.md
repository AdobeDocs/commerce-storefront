---
title: Portal
description: Render content into a separate DOM node appended to the document
  body so overlays, tooltips, and popovers escape parent layout constraints.
---

# Portal

Use `Portal` to render content into a separate DOM node appended to `document.body`, so overlays such as modals, tooltips, and popovers can escape a parent's layout and stacking constraints. Portal creates this node when it mounts and removes it when it unmounts, and marks it with a `data-portal-root` attribute so you can find it in your browser's DevTools.

For example, `ProductItemCard`'s image container clips anything that renders past its edge, so its images crop cleanly. A tooltip that pops up above the image would get clipped by that same edge, so nest it in a `Portal`: it renders in the DOM as a sibling of the image container instead, even though your code still nests it inside the image slot.

![The same running app, shown two ways: your code nests Portal inside the image container, but its content ends up beside it in the DOM](../../images/75681ceb1faf-diagram.png)

The same running app, shown two ways: your code nests Portal inside the image container, but its content ends up beside it in the DOM

Both panels describe the same moment, not a before and after. Preact first renders Portal's children at the element you pass to `provider.render`, then immediately moves them into the portal root, before the browser paints. You never see the content in its original position.

## Import

```js
import { Portal } from '@dropins/tools/components.js';
```

## Props

| Prop       | Type                | Req? | Description                                 |
| ---------- | ------------------- | ---- | ------------------------------------------- |
| `children` | `ComponentChildren` | Yes  | The content to render into the portal root. |

## Example

Render a tooltip through a portal so `ProductItemCard`'s image container doesn't clip it. Build the children with `h`.

```js
import { ProductItemCard, Portal, provider } from '@dropins/tools/components.js';
import { h } from '@dropins/tools/preact.js';

// ProductItemCard's image container clips overflow, so portal the tooltip
// out to keep it fully visible.
await provider.render(ProductItemCard, {
  initialized: true,
  image: h('div', {}, [
    h('img', { src: '/media/product.jpg', alt: 'Product name' }),
    h(Portal, {
      children: h('div', { className: 'tooltip' }, 'Tooltip content'),
    }),
  ]),
})(document.querySelector('.product-item'));
```

## Related

- [Modal](./modal.md) — an overlay that renders through a portal.
- [ProductItemCard](./productitemcard.md) — its image container clips overflow that a portal can escape.
- [Design tokens](../design/index.md) — the colors, spacing, and typography overlays use.
