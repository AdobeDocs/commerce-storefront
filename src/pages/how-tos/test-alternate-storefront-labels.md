---
title: Test alternate storefront labels
description: Add a variant placeholders file to a page experiment so one page
  version uses different storefront labels.
---

# Test alternate storefront labels

Give an experiment variant different storefront labels without changing the labels on the original page.

## Before you begin

- Follow [Create a page experiment](./create-page-experiment.md) to prepare the original and variant pages.
- Review [Change labels and placeholders](./change-labels-and-placeholders.md) to find the existing keys for the labels you want to test.
- Ask your developer to confirm that the page's `Placeholders` metadata supports overrides in your storefront.

## Add the variant labels

1. Create a variant placeholders sheet using your project's existing placeholders format. Give it a distinct path, such as `/experiments/cart-labels`.

2. Add only the labels you want to override. Use the existing label key in the **Key** column and your alternate wording in the **Value** column.

   ![A placeholders sheet containing keys and their alternate label values.](./images/1401bd6ee3ab-PlaceholderOverrides.png)

   Existing placeholder keys with alternate label values.

3. Preview the placeholders sheet and confirm its JSON URL using your project's authoring workflow. For the example path, that URL is `/experiments/cart-labels.json`.

4. Open the variant page and add a `Placeholders` row to its metadata table.

   | metadata     |                               |
   | ------------ | ----------------------------- |
   | Placeholders | /experiments/cart-labels.json |

   Replace the example path with your variant file's JSON URL. Merge the first-row cells in the document. Do not add this override to the original page.

5. Preview the experiment and compare the labels on the original and variant pages.

## Check the result

Confirm that the variant displays your alternate wording, the original retains its labels, and labels you did not override still appear normally. If a label does not change, check its key and the placeholders URL.

Follow your team's experiment launch and measurement process when both versions are ready. For a permanent label change without an experiment, use [Change labels and placeholders](./change-labels-and-placeholders.md) instead.
