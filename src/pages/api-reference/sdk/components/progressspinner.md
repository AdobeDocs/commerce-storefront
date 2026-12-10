---
title: Progress Spinner
description: Use Progress Spinners to indicate loading or processing states.
---

# Progress Spinner

Use `ProgressSpinner` to indicate ongoing activity or a loading state. Render it on its own, or wrap other content as children to overlay the spinner on a dimmed background while that content updates.

![The SDK ProgressSpinner showing a loading indicator over content.](../../images/af1bbb33002b-progressspinner.webp)

## Import

```js
import { ProgressSpinner } from '@dropins/tools/components.js';
```

## Props

| Prop        | Type                                      | Req? | Description                                 |
| ----------- | ----------------------------------------- | ---- | ------------------------------------------- |
| `size`      | `'small' \| 'medium' \| 'big' \| 'large'` | No   | Size of the spinner. Defaults to small.     |
| `stroke`    | `'1' \| '2' \| '3' \| '4'`                | No   | Stroke width of the spinner. Defaults to 4. |
| `ariaLabel` | `string`                                  | No   | Accessible label for the spinner.           |

`ProgressSpinner` also accepts standard HTML attributes (for example, `className`, `style`), except `size`. Pass `children` to render the spinner as an overlay on top of that content.

## Example

```js
import { ProgressSpinner, provider } from '@dropins/tools/components.js';

await provider.render(ProgressSpinner, {
  size: 'medium',
  stroke: '4',
  ariaLabel: 'Updating',
})(document.querySelector('.progress-spinner'));
```

## Related

- [Button](./button.md) — often renders a spinner while an action is in progress.
- [Design tokens](../design/index.md) — the colors and sizing the spinner uses.
