---
title: Container slots
description: Learn how to use drop-in slots to customize drop-in components.
---

# Container slots

Using slots provides the deepest level of customization for drop-in components. A slot provides a place in a drop-in container to add your own UI components and functions. This architecture makes it easy to change the default look, layout, and behavior. Let's learn how slots work.

## Big Picture

![What is a slot?](../images/60a6e3537558-what-is-a-slot.png)What is a slot?

The following functions are available to all slots:

1. `prependSibling`: Prepends a new HTML element before the content of the slot.
2. `prependChild`: Prepends a new HTML element to the content of the slot.
3. `replaceWith`: Replaces the content of the slot with a new HTML element.
4. `appendChild`: Appends a new HTML element to the content of the slot.
5. `appendSibling`: Appends a new HTML element after the content of the slot.
6. `remove`: Removes the slot from the DOM.
7. `getSlotElement`: Gets a slot element.
8. `onChange`: Listens to changes in the context of the slot.
9. `dictionary`: Provides a JSON Object for the current locale. If the locale changes, the `dictionary` values change to reflect the values for the selected language.

## Best practice for dynamic slot content

**Do not use context methods inside other context methods.** Context methods include `appendChild()`, `prependChild()`, `replaceWith()`, `appendSibling()`, `prependSibling()`, `remove()`, `getSlotElement()`, and `onChange()`.

Instead, create and append wrapper elements on mount, then update their content inside callbacks using standard DOM methods like `innerHTML`:

```js
slots: {
  MySlot: (ctx) => {
    const wrapper = document.createElement('div');
    
    // Use context method on mount (outside other context methods)
    ctx.appendChild(wrapper);
    
    // Update content inside onChange using standard DOM methods
    ctx.onChange((next) => {
      if (next.data.condition) {
        wrapper.innerHTML = 'Content A';
      } else {
        wrapper.innerHTML = 'Content B';
      }
    });
  }
}
```

```js
// ❌ Incorrect: Calling context method inside context method
ctx.onChange((next) => {
  const element = document.createElement('div');
  ctx.appendChild(element);  // Incorrect - context method inside context method
});
```

## Related resources

- [Extending drop-in components](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/extending/) - Advanced customization techniques
- [Cart drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/cart/) - Cart drop-in documentation
- [Recommendations drop-in](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/recommendations/) - Recommendations drop-in documentation
