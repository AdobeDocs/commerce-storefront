---
title: OrderSummaryLine container
description: Build labeled rows such as shipping or tax inside OrderSummary by
  pairing a label with a price VNode and optional class suffixes.
---

# OrderSummaryLine container

The `OrderSummaryLine` container displays a line item in the order summary. The `OrderSummaryLine` container behaves like a wrapper for the `OrderSummaryLine` component. The component ultimately decides how to render the line item, based on the `children` attribute.

![OrderSummaryLine container](../../../images/9eb49c47c850-order-summary-line.png)

OrderSummaryLine container

## Configurations

The `OrderSummaryLine` container provides the following configuration options:

| Parameter          | Type              | Required | Description                                                                                   |
| ------------------ | ----------------- | -------- | --------------------------------------------------------------------------------------------- |
| `label`            | `VNode \| string` | Yes      | The label for the order summary line. Accepts a plain string or a VNode for custom rendering. |
| `price`            | `VNode`           | Yes      | The price for the order summary line.                                                         |
| `classSuffixes`    | `string[]`        | No       | An array of class suffixes to apply to the order summary line.                                |
| `labelClassSuffix` | `string`          | No       | The class suffix to apply to the label.                                                       |
| `testId`           | `string`          | No       | The test ID for the order summary line.                                                       |
| `children`         | `VNode[]`         | No       | The child elements to be rendered inside the order summary.                                   |

## Example configuration

The following example adds the Fixed Product Tax (PDT) line to the order summary:

```js
updateLineItems: (lineItems) => {
  const totalFpt = ctx.data.items.reduce((allItemsFpt, item) => {
    const itemFpt = item.fixedProductTaxes.reduce(
      (accumulator, fpt) => {
        accumulator.labels.push(fpt.label);
        accumulator.total += fpt.amount.value;
        return accumulator;
      },
      {
        labels: [],
        total: 0
      }
    );
    allItemsFpt.labels = [...allItemsFpt.labels, ...itemFpt.labels];
    allItemsFpt.total += itemFpt.total;
    return allItemsFpt;
  }, {
    labels: [],
    total: 0
  });

  lineItems.push({
    key: 'fpt',
    sortOrder: 350,
    title: 'Fixed Product Tax',
    content: OrderSummaryLine({
      label: "FPT(" + totalFpt.labels.join(',') + ')',
      price: Price({ amount: totalFpt.total }),
      classSuffix: 'fpt'
    })
  });

  return lineItems;
};
```
