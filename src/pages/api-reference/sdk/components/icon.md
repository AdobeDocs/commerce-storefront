---
title: Icon
description: Render an SVG icon from the built-in Commerce icon set, a custom
  component, or a same-domain SVG URL, with preset sizes and stroke widths.
---

# Icon

Use `Icon` to render an SVG symbol that conveys meaning or reinforces an action. The `source` prop accepts three kinds of value: a built-in icon name, your own SVG component, or a same-domain URL to an SVG file. External URLs are rejected for security.

![The SDK Icon rendered as an SVG symbol.](../../images/57fa86f03dc3-icon.webp)

## Import

```js
import { Icon } from '@dropins/tools/components.js';
```

## Props

| Prop     | Type                                           | Req? | Description                                                                           |
| -------- | ---------------------------------------------- | ---- | ------------------------------------------------------------------------------------- |
| `source` | `IconType \| FunctionComponent \| string`      | No   | The icon to render: a built-in icon name, an SVG component, or a same-domain SVG URL. |
| `size`   | `'12' \| '16' \| '24' \| '32' \| '64' \| '80'` | No   | Icon size in pixels. Defaults to 24.                                                  |
| `stroke` | `'1' \| '2' \| '3' \| '4'`                     | No   | Stroke width. Applies only to stroke-based icons. Defaults to 2.                      |
| `title`  | `string`                                       | No   | Accessible title announced by screen readers.                                         |

`Icon` also accepts standard SVG attributes (for example, `className`), except `size`.

## Example

```js
import { Icon, Button, provider } from '@dropins/tools/components.js';
import { h } from '@dropins/tools/preact.js';

// Pass a built-in icon into another component's `icon` prop
await provider.render(Button, {
  children: 'Search',
  icon: h(Icon, { source: 'Search' }),
})(document.querySelector('.search'));

// Render an icon on its own, at a larger size
await provider.render(Icon, { source: 'Cart', size: '32' })(document.querySelector('.cart-icon'));

// Load a same-domain SVG by URL; external URLs are rejected for security
await provider.render(Icon, {
  source: `${window.location.origin}/icons/custom.svg`,
  title: 'Custom',
})(document.querySelector('.custom-icon'));
```

## Built-in icons

Pass any of these names as a string to `source` (for example, `source: 'Cart'`):

- ![Add icon](../../images/1520660c5b00-Add.png) `Add`

- ![AddressBook icon](../../images/7b95a1b0527c-AddressBook.png) `AddressBook`

- ![Bulk icon](../../images/252f156cc826-Bulk.png) `Bulk`

- ![Burger icon](../../images/364193c33d0c-Burger.png) `Burger`

- ![Business icon](../../images/35e9ef0067ed-Business.png) `Business`

- ![Card icon](../../images/e21e791e303d-Card.png) `Card`

- ![Cart icon](../../images/2d3e0c7fd1e7-Cart.png) `Cart`

- ![Check icon](../../images/ca25345517e4-Check.png) `Check`

- ![CheckWithCircle icon](../../images/e7d3729ef483-CheckWithCircle.png) `CheckWithCircle`

- ![ChevronDown icon](../../images/b9fd463df33c-ChevronDown.png) `ChevronDown`

- ![ChevronRight icon](../../images/f35c276198b0-ChevronRight.png) `ChevronRight`

- ![ChevronUp icon](../../images/e007a353b152-ChevronUp.png) `ChevronUp`

- ![Close icon](../../images/19a264720265-Close.png) `Close`

- ![Coupon icon](../../images/47c6f6f173de-Coupon.png) `Coupon`

- ![Date icon](../../images/afe28349794c-Date.png) `Date`

- ![Delivery icon](../../images/a8a9117389b2-Delivery.png) `Delivery`

- ![Edit icon](../../images/0496f099bfea-Edit.png) `Edit`

- ![EmptyBox icon](../../images/1c625b8379fd-EmptyBox.png) `EmptyBox`

- ![Eye icon](../../images/8c9525a23722-Eye.png) `Eye`

- ![EyeClose icon](../../images/ae27ade60769-EyeClose.png) `EyeClose`

- ![Gift icon](../../images/4d4e24205b00-Gift.png) `Gift`

- ![GiftCard icon](../../images/bda57e543995-GiftCard.png) `GiftCard`

- ![Heart icon](../../images/f9b1ce81a14a-Heart.png) `Heart`

- ![HeartFilled icon](../../images/46d68494ddb5-HeartFilled.png) `HeartFilled`

- ![InfoFilled icon](../../images/5d2baa7c5845-InfoFilled.png) `InfoFilled`

- ![List icon](../../images/29b3c48553a2-List.png) `List`

- ![Locker icon](../../images/68de2ed47e4d-Locker.png) `Locker`

- ![Minus icon](../../images/73de697bd70a-Minus.png) `Minus`

- ![Order icon](../../images/e3a19e1730ec-Order.png) `Order`

- ![OrderError icon](../../images/be46cabb5715-OrderError.png) `OrderError`

- ![OrderSuccess icon](../../images/b859a4f4e6f2-OrderSuccess.png) `OrderSuccess`

- ![PaymentError icon](../../images/110250d909a4-PaymentError.png) `PaymentError`

- ![Placeholder icon](../../images/57e55d9d09f8-Placeholder.png) `Placeholder`

- ![PlaceholderFilled icon](../../images/23da44084a7c-PlaceholderFilled.png) `PlaceholderFilled`

- ![Purchase icon](../../images/39b9b2c491e0-Purchase.png) `Purchase`

- ![Quote icon](../../images/57df463f3fb7-Quote.png) `Quote`

- ![Search icon](../../images/efdfdc3c150a-Search.png) `Search`

- ![SearchFilled icon](../../images/628e94e262d4-SearchFilled.png) `SearchFilled`

- ![Sort icon](../../images/35583366e1dd-Sort.png) `Sort`

- ![Star icon](../../images/8a437bc8a059-Star.png) `Star`

- ![Structure icon](../../images/41e2000f4eea-Structure.png) `Structure`

- ![Team icon](../../images/224279fef3ae-Team.png) `Team`

- ![Trash icon](../../images/1f1579ee3374-Trash.png) `Trash`

- ![User icon](../../images/fdf1f255037a-User.png) `User`

- ![View icon](../../images/9f8d4f67502e-View.png) `View`

- ![Wallet icon](../../images/b3177089148b-Wallet.png) `Wallet`

- ![Warning icon](../../images/d4fd2ca94dc3-Warning.png) `Warning`

- ![WarningFilled icon](../../images/8240b6a7d2a9-WarningFilled.png) `WarningFilled`

- ![WarningWithCircle icon](../../images/635b87589725-WarningWithCircle.png) `WarningWithCircle`

## Related

- [Button](https://experienceleague.adobe.com/en/tools/commerce-storefront/sdk/components/button/) — commonly takes an `Icon` as its `icon` prop.
- [Design tokens](https://experienceleague.adobe.com/en/tools/commerce-storefront/sdk/design/) — the sizing and color scales icons use.
