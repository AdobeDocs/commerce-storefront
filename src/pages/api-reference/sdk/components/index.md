---
title: SDK components
description: Browse interactive inputs, navigation, layout, and cart primitives
  shipped with the Storefront SDK to stitch Cart, Checkout, PDP, and account
  experiences.
---

# SDK components

The SDK provides a flexible set of components for actions, containers, navigation, and text that you can combine and customize to build your storefront interface.

## Rendering a component

Storefront blocks are plain JavaScript to which you add an SDK component by calling `provider.render` with the component and its props, then the target element. It returns an instance you keep to update or remove the component later:

```js
import { Button, provider } from '@dropins/tools/components.js';

// provider.render(Component, props) returns a function;
// calling that function with a target element mounts the component into it.
const instance = await provider.render(Button, {
  children: 'Add to cart',
  onClick: yourAddToCart,
})(document.querySelector('.add-to-cart'));

// Update props after render:
instance.setProps((prev) => ({ ...prev, disabled: true }));

// Remove the component:
instance.remove();
```

## Components

The SDK provides the following collection of reusable UI components:

- [Accordion](./accordion.md) - Expandable content sections
- [ActionButton](./actionbutton.md) - Button with loading states
- [ActionButtonGroup](./actionbuttongroup.md) - Group of action buttons
- [AlertBanner](./alertbanner.md) - Notification banner
- [Breadcrumbs](./breadcrumbs.md) - Navigation breadcrumbs
- [Button](./button.md) - Basic button component
- [Card](./card.md) - Content container
- [CartItem](./cartitem.md) - Shopping cart item
- [CartList](./cartlist.md) - Shopping cart list
- [Checkbox](./checkbox.md) - Checkbox input
- [ColorSwatch](./colorswatch.md) - Color selection swatch
- [ContentGrid](./contentgrid.md) - Grid layout for content
- [Divider](./divider.md) - Horizontal divider
- [Field](./field.md) - Form field wrapper
- [Header](./header.md) - Page header
- [Icon](./icon.md) - SVG icon component
- [IllustratedMessage](./illustratedmessage.md) - Illustration with text
- [Image](./image.md) - Image component
- [ImageSwatch](./imageswatch.md) - Image selection swatch
- [Incrementer](./incrementer.md) - Incrementer component
- [InlineAlert](./inlinealert.md) - Inline alert component
- [Input](./input.md) - Text input field
- [InputDate](./inputdate.md) - Date input field
- [InputFile](./inputfile.md) - File upload input
- [InputPassword](./inputpassword.md) - Password input field
- [LiveRegion](./liveregion.md) - Screen reader announcements for dynamic content
- [Modal](./modal.md) - Modal component
- [MultiSelect](./multiselect.md) - Multi-option select with search and bulk actions
- [Pagination](./pagination.md) - Page navigation
- [Picker](./picker.md) - Selection picker
- [Portal](./portal.md) - Mount UI outside the parent DOM tree
- [Price](./price.md) - Price display
- [PriceRange](./pricerange.md) - Price range display
- [ProductItemCard](./productitemcard.md) - Product information card
- [ProgressSpinner](./progressspinner.md) - Loading indicator
- [RadioButton](./radiobutton.md) - Radio button input
- [Skeleton](./skeleton.md) - Loading placeholder
- [Table](./table.md) - Structured, sortable data table
- [Tag](./tag.md) - Label tag
- [TextArea](./textarea.md) - Multi-line text input
- [TextSwatch](./textswatch.md) - Text selection swatch
- [ToggleButton](./togglebutton.md) - Toggle switch button
