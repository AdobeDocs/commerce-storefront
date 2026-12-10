---
title: ResetPassword container
description: Collect an email address to trigger Adobe Commerce password reset
  emails with links that continue the flow in UpdatePassword.
---

# ResetPassword container

The ResetPassword container renders a dialog that initiates the process of resetting the user's password. The user must provide their email address to receive a password reset link.

![ResetPassword container](../../../images/02f93746b877-reset-password.png)

ResetPassword container

Upon success, Commerce sends the user an email with a link in the following format:

```text
https://www.example.com/customer/account/createPassword/?email=<user_email>&id=<user_id>&token=<token>
```

The user will also see an appropriate notification on the storefront. Clicking the link leads the user to the [UpdatePassword container](./update-password.md).

![ResetPassword response](../../../images/873fd2b745e6-reset-password-response.png)

ResetPassword response

## ResetPassword configurations

The ResetPassword container provides the following configuration options:

| Options           | Type             | Req? | Description                                                                                                                 |
| ----------------- | ---------------- | ---- | --------------------------------------------------------------------------------------------------------------------------- |
| formSize          | default \| small | No   | Controls form paddings and spacing. Use "small" to embed the form in small layout containers like a dropdown in the header. |
| routeSignIn       | function         | No   | Determines where the “Back to sign in” link redirects the customer.                                                         |
| onErrorCallback   | function         | No   | Callback executed when an error occurs, receiving the error object as a parameter.                                          |
| onSuccessCallback | function         | No   | Callback executed when the password reset email is sent successfully.                                                       |

## Example

The following example checks whether the user is authenticated. If the user is authenticated, the user is redirected to the customer account page. If the user is not authenticated, the user is redirected to the ResetPassword container.

```javascript
export default async function decorate(block) {
  if (checkIsAuthenticated()) {
    window.location.href = CUSTOMER_ACCOUNT_PATH;
  } else {
    await authRenderer.render(ResetPassword, {
      routeSignIn: () => CUSTOMER_LOGIN_PATH,
    })(block);
  }

  events.on('authenticated', (authenticated) => {
    if (authenticated) window.location.href = CUSTOMER_ACCOUNT_PATH;
  });
}
```
