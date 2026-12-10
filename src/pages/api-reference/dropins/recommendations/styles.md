---
title: Recommendations styles
description: CSS classes and customization examples for the Recommendations drop-in.
---

# Recommendations styles

Customize the Recommendations drop-in using CSS classes and design tokens. This page covers the Recommendations-specific container classes and customization examples. For comprehensive information about design tokens, responsive breakpoints, and styling best practices, see [Styling Drop-In Components](../../../developers/dropins/styling/index.md).

## Customization example

Add this to the CSS file of the specific [commerce block](https://github.com/hlxsites/aem-boilerplate-commerce/blob/main/blocks/) where you're using the Recommendations drop-in.

For a complete list of available design tokens (colors, spacing, typography, and more), see the [Design tokens reference](../../../developers/dropins/styling/index.md#design-tokens-reference).

**styles/styles.css**

```diff
 .recommendations-product-list {
-  gap: var(--spacing-size-6);
+  gap: var(--color-brand-800);
 }
```

## Container classes

The Recommendations drop-in uses BEM-style class naming. Use the browser DevTools to inspect elements and find specific class names.

```css
/* ProductList */
.dropin-button--primary {}
.dropin-price--default {}
.dropin-product-item-card {}
.dropin-product-item-card__price {}
.dropin-product-item-card__sku {}
.recommendations-carousel__content {}
.recommendations-product-list {}
.recommendations-product-list--empty {}
.recommendations-product-list__heading {}
```
