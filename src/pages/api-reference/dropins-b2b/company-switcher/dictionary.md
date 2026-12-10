---
title: Company Switcher Dictionary
description: Customize user-facing text and labels in the Company Switcher
  drop-in for localization and branding.
---

# Company Switcher Dictionary

The **Company Switcher dictionary** contains all user-facing text, labels, and messages displayed by this drop-in. Customize the dictionary to:

- **Localize** the drop-in for different languages and regions
- **Customize** labels and messages to match your brand voice
- **Override** default text without modifying source code for the drop-in

Dictionaries use the **i18n (internationalization)** pattern, where each text string is identified by a unique key path.

## How to customize

Override dictionary values during drop-in initialization. The drop-in deep-merges your custom values with the defaults.

```javascript
import { initialize } from '@dropins/storefront-company-switcher';

await initialize({
  langDefinitions: {
    en_US: {
        "Company Switcher": {
          "Component": {
            "heading": "My Custom Heading",
            "buttonText": "Click Me"
          }
        }
      }
  }
});
```

You only need to include the keys you want to change. For multi-language support and advanced patterns, see the [Dictionary customization guide](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/dictionaries/).

## Default keys and values

Below are the default English (`en_US`) strings provided by the **Company Switcher** drop-in:

**en_US.json**

```json
{
  "": {}
}
```
