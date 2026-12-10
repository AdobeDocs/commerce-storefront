---
title: AuthCombine container
description: Ship one dialog that switches between sign-in, sign-up, and
  reset-password flows using built-in navigation links between forms.
---

# AuthCombine container

The AuthCombine container renders a dialog that combines the sign-in, sign-up, and reset password forms. The user can switch between the forms using the provided links.

![AuthCombine container](../../../images/ef560a2b5a09-auth-combine.png)

AuthCombine container

## AuthCombine configurations

The AuthCombine container provides the following configuration options:

| Options                 | Type                | Req? | Description                          |
| ----------------------- | ------------------- | ---- | ------------------------------------ |
| defaultView             | activeComponentType | No   | Specifies which form is the default. |
| signInFormConfig        | SignInFormProps     | No   | Renders the SignIn container.        |
| signUpFormConfig        | SignUpFormProps     | No   | Renders the SignUp container.        |
| resetPasswordFormConfig | SignUpFormProps     | No   | Renders the ResetPassword container. |

## Example

The following example renders the AuthCombine container with the provided form configurations.

```javascript
{
  authRenderer.render(AuthCombine, {
    signInFormConfig,
    signUpFormConfig,
    resetPasswordFormConfig,
  })(signInForm);
};
```
