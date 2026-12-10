---
title: CustomerInformation container
description: Let shoppers view and edit profile name, contact fields, email, and
  password from the default or edit modes in the account area.
---

# CustomerInformation container

The `CustomerInformation` container is a standalone component that provides customers with access to their personal information. It allows users to view and edit their profile details, including their name, contact information, password, and email address.

The following images show the default view, edit view, edit view with password input, and change password view of the CustomerInformation container:

![Default view](../../../images/56ca98b980bc-customer-info-default.png)

Default view

![Edit view](../../../images/54826c0818aa-customer-info-edit.png)

Edit view

![Edit view with password input](../../../images/b3f836f605dd-customer-info-edit-with-password.png)

Edit view with password input

![Change password view](../../../images/7513fa6537c6-customer-info-change-password.png)

Change password view

<InlineAlert slots="heading, text1" variant="info" />

### Tip

Custom customer attributes and attribute validation are supported. See [Customer attribute properties](https://experienceleague.adobe.com/en/docs/commerce-admin/customers/customer-accounts/attributes/attribute-properties) in the *Customer Management Guide* for more information.

## Configurations

The CustomerInformation container provides the following configuration options:

| Options            | Type    | Req? | Description                                                             |
| ------------------ | ------- | ---- | ----------------------------------------------------------------------- |
| className          | string  | No   | A custom CSS class to be applied to the address container.              |
| withHeader         | boolean | No   | Whether to show/hide container header.                                  |
| slots.CustomerData | slot    | No   | Overrides or extends information provided on the customer details card. |

## Example

The following example demonstrates how to use the CustomerInformation container:

```javascript
export default async function decorate(block) {
  if (!checkIsAuthenticated()) {
    window.location.href = CUSTOMER_LOGIN_PATH;
  } else {
    await accountRenderer.render(CustomerInformation, {})(block);
  }
}
```
