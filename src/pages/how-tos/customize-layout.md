---
title: Customize AddressForm layout
description: Learn how to implement and customize the user account drop-in component.
---

# Customize AddressForm layout

The AddressForm container provides a highly configurable and customizable layout for seamless integration. The sorting of address attributes is managed through the Adobe Commerce Admin settings, giving flexibility in how data fields are displayed.

## What you'll edit or create

- Edit the address styles — `blocks/commerce-addresses/commerce-addresses.css`
- Edit the `.account-address-form` grid rules
- Edit the `grid-template-columns` property

### Layout Customization Example

The following examples show how to adjust the [storefront-addresses](https://github.com/hlxsites/aem-boilerplate-commerce/blob/main/blocks/commerce-addresses/commerce-addresses.css) block CSS in a boilerplate environment to customize the address form layout.

In the default layout, some fields are half width, while others take up the whole width.

![Default layout of the AddressForm container](./images/adde7edba15d-initial-form-layout.png)

Default layout of the AddressForm container

To set all fields to half width, add the following CSS rule to the `storefront-addresses` block:

```css
.commerce-addresses .account-address-form {
   grid-template-columns: repeat(2,1fr);
}
```

![Two column layout of the AddressForm container](./images/6daa22b06794-two-column-layout.png)

Two column layout of the AddressForm container

To set the text area and button group to 100% width while keeping the other fields at half width:

```css
.commerce-addresses .account-address-form div.account-address-form__field--test_text_area,
.commerce-addresses .account-address-form div.account-address-form-wrapper__buttons {
   grid-column: span 2;
}
```

Notice that the CSS selector includes the modifier `--test_text_area`, allowing you to target a specific field by attribute code.

![Two column layout with full width text box](./images/d74d50302fdb-mixed-layout.png)

Two column layout with full width text area

To create a three-column layout with a full-size text area and button area, set the grid template columns to `repeat(3,1fr)`:

```css
.commerce-addresses .account-address-form {
   grid-template-columns: repeat(3,1fr);
}

.commerce-addresses .account-address-form div.dropin-field {
   grid-column: span 1;
}

.commerce-addresses .account-address-form div.account-address-form__field--test_text_area,
.commerce-addresses .account-address-form div.account-address-form-wrapper__buttons {
   grid-column: span 3;
}
```

![Three column layout with full width text area](./images/5ec81899fbf5-three-column-layout.png)

Three column layout with full width text area

## What you'll build

By the end of this how-to, you'll have:

- A one-column AddressForm layout for the fields that default to 50% width, using a CSS override you add to the `commerce-addresses` block.
- A two-column AddressForm layout with the text area and button row spanning the full width, using `grid-template-columns` and the `account-address-form-wrapper__buttons` class.
- A three-column AddressForm layout using the same technique, for storefronts that want more fields per row.

The visual layout of the form, including input widths (such as 50% or 100% to position multiple inputs on the same line), is controlled by CSS. This enables integrators to tailor the form's appearance by applying custom CSS rules.

By default, the first name and last name fields in the address form are set to 50% width. The display is controlled through CSS, as the form is implemented using a grid layout:

![Default AddressForm container](./images/90666d566c97-address-form-two-column.png)

Default AddressForm container

To modify the layout and render these fields as full-width, create custom CSS rules at the boilerplate level and use them to override default container CSS:

![One column AddressForm container](./images/863448cc0319-address-form-one-column.png)

One column AddressForm container

Using this approach, you can easily customize the address form layout during the integration process, such as implementing a three-column layout to display three fields in a row. These adjustments require only basic CSS knowledge for effective customization.

This approach is fully applicable to address forms in all views of the Addresses container, as it utilizes the AddressForm container internally.

## Related

- [AddressForm container](../api-reference/dropins/user-account/containers/address-form.md) — reference for the form you customized.
- [Slots](../api-reference/dropins/user-account/slots.md) — the slot system used for layout changes.
