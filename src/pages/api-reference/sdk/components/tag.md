---
title: Tag
description: Display compact status or filter tags with removable or static
  styles for cart labels, promos, account chips, and other Commerce drop-in
  metadata.
---

# Tag

Use `Tag` to display a compact piece of message text, such as a status or filter label. Pass plain text with `label`, or pass `children` to render your own markup. The component renders nothing when you provide neither.

![The SDK Tag showing a compact status label.](../../images/b03a6b00673a-tag.webp)

## Import

```js
import { Tag } from '@dropins/tools/components.js';
```

## Props

| Prop       | Type               | Req? | Description                                           |
| ---------- | ------------------ | ---- | ----------------------------------------------------- |
| `label`    | `string`           | No   | Custom text to display. Ignored when children is set. |
| `children` | `VNode \| VNode[]` | No   | Content to render instead of the label.               |

`Tag` also accepts standard HTML attributes (for example, `className`), except `onChange` and `icon`.

## Example

```js
import { Tag, provider } from '@dropins/tools/components.js';

await provider.render(Tag, { label: 'Shipping' })(document.querySelector('.tag'));
```

## Related

- [Icon](./icon.md) — render an icon inside a tag through `children`.
- [Design tokens](../design/index.md) — the colors, spacing, and typography the tag uses.
