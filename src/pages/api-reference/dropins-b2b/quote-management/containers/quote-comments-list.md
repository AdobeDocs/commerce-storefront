---
title: QuoteCommentsList Container
description: Learn about the QuoteCommentsList container in the Quote Management drop-in.
---

# QuoteCommentsList Container

The `QuoteCommentsList` container displays all comments and communications between buyer and seller for a negotiable quote.

## Configuration

The `QuoteCommentsList` container provides the following configuration options:

| Parameter     | Type                   | Req? | Description                                                                                                   |
| ------------- | ---------------------- | ---- | ------------------------------------------------------------------------------------------------------------- |
| `quoteData`   | `NegotiableQuoteModel` | No   | Quote data object. Auto-populated from drop-in state when omitted.                                            |
| `initialData` | `object`               | No   | Preloaded data for the model before backend data is fetched. Use for testing, SSR, or improving initial load. |

## Slots

This container does not expose any customizable slots.

## Usage

The following example demonstrates how to use the `QuoteCommentsList` container:

```js
import { render as provider } from '@dropins/storefront-quote-management/render.js';
import { QuoteCommentsList } from '@dropins/storefront-quote-management/containers/QuoteCommentsList.js';

// Omit quoteData to use drop-in state. When passing from parent:
const quoteData = props.quoteData;
await provider.render(QuoteCommentsList, {
  quoteData,
})(block);
```
