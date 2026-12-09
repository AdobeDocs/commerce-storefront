---
title: Section Metadata
description: Control page layout and section styling using section metadata
  tables in document authoring.
---

# Section Metadata

Section metadata controls the styling and layout of sections containing your commerce blocks. Add a Section Metadata table to your document to apply visual styling to an entire section.

## What is section metadata?

Section metadata is a special table that styles the section wrapping your content. Block configuration controls the behavior of individual blocks, while section metadata controls the visual presentation of the section container.

### Section vs. Block

- Section — The container that wraps one or more blocks on your page
- Block — The individual commerce functionality (cart, checkout, product details)
  See [Commerce blocks](./blocks.md).
- Section Metadata — Styling applied to the section container
- Block Configuration — Settings specific to the block's functionality

### Section vs. Page metadata

Both can be used on the same page but serve different purposes.

- Section metadata — Controls section styling and visual presentation (covered on this page)
- Page metadata — Controls SEO, caching, social sharing, and page structure. See the [Page metadata guide](./page-metadata.md).

## How to use section metadata

Follow [Apply section styling](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/apply-section-styling/) to create or update the table, choose a supported style, and check the result. The properties below describe the available settings.

## Example

Apply a light background to highlight a section:

| section-metadata |       |
| ---------------- | ----- |
| Style            | light |

## Available section metadata properties

### Style property

Use the `Style` property to apply a light gray background to your sections:

- `light` — Applies light gray background
- `highlight` — Applies light gray background

Both values produce the same visual effect and help distinguish sections from the rest of the page.

### Custom properties

You can add custom properties if your developer has configured them for your site. Common examples include `Theme`, `Background Color`, or `Analytics Section`.

<InlineAlert slots="heading, text1" variant="info" />

### Custom properties

Use Title Case with spaces for property names (e.g., `Background Color`, `Analytics Section`). Check with your developer to confirm which custom properties are available before using them.
