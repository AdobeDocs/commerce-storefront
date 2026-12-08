---
title: Divider
description: Use Divider to separate and group content or build rhythm and
  structure, in primary or secondary variants.
---

# Divider

Use `Divider` to separate and group content or build rhythm and structure. It renders a styled `<hr>` element.

![The SDK Divider rendered as a horizontal rule between content.](../../images/ed7d5489785f-divider.webp)

## Import

```js
import { Divider } from '@dropins/tools/components.js';
```

## Props

| Prop      | Type                       | Req? | Description                                    |
| --------- | -------------------------- | ---- | ---------------------------------------------- |
| `variant` | `'primary' \| 'secondary'` | No   | Change the divider style. Defaults to primary. |

`Divider` also accepts a `className` prop, which is added to the rendered `<hr>`. Other standard HTML attributes aren't applied to the element.

## Example

```js
import { Divider, provider } from '@dropins/tools/components.js';

await provider.render(Divider, {
  variant: 'secondary',
  className: 'my-divider',
})(document.querySelector('.divider'));
```

## Related

- [Header](https://experienceleague.adobe.com/en/tools/commerce-storefront/sdk/components/header/) — renders a Divider beneath its title.
- [Design tokens](https://experienceleague.adobe.com/en/tools/commerce-storefront/sdk/design/) — the colors and spacing the divider uses.
