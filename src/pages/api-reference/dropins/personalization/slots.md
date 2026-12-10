---
title: Personalization Slots
description: Customize UI sections in the Personalization drop-in using slots.
---

# Personalization Slots

The Personalization drop-in exposes slots for customizing specific UI sections. Use slots to replace or extend container components. For default properties available to all slots, see [Extending drop-in components](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/extending/).

| Container                               | Slots     |
| --------------------------------------- | --------- |
| [`TargetedBlock`](#targetedblock-slots) | `Content` |

<InlineAlert slots="heading, text1" variant="info" />

### Slot usage best practice

Do not use context methods inside other context methods (for example, `appendChild()` inside `onChange()`). See [Slots best practices](../../../developers/dropins/slots.md#best-practice-for-dynamic-slot-content) for details and examples.

## TargetedBlock slots

The slots for the `TargetedBlock` container allow you to customize its appearance and behavior.

```typescript
interface TargetedBlockProps {
  slots?: {
    Content: SlotProps
  };
}
```
