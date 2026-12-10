---
title: Integrate address verification
description: Learn how to integrate a third-party address verification API with
  the Commerce boilerplate template.
---

# Integrate address verification

## What you'll edit or create

- Create the autocomplete script from the sample — `blocks/commerce-checkout/address-autocomplete.js`
- Edit the checkout block — `blocks/commerce-checkout/commerce-checkout.js`
- Edit the `initializeCheckout()` function

## What you'll build

By the end of this how-to, you'll have:

- A copy of the `address-autocomplete.js` sample script (from `/public/samples/address-autocomplete.js`) added to your project and configured with your Google API key.
- Google Places autocomplete wired into the shipping form in `commerce-checkout.js`, triggering suggestions as the shopper types a street address.
- Selected suggestions that automatically fill in the street, city, country, and postal code fields.

You might want to enhance the shopper experience by streamlining the process of populating and verifying the shipping address, thereby reducing the risk of user error. You can achieve this by implementing a third-party address lookup and autocomplete APIs, such as those provided by [Google Places](https://mapsplatform.google.com/maps-products/#places).

This how-to describes how to override any field in a checkout address form and extend it to integrate with this service. The implementation supports backend-configurable validation and full form submission integration.

Upon successful completion of this how-to, a form similar to the following will be displayed:

![Autocomplete shipping address](./images/903201342d9a-address-lookup.png)

Autocomplete shipping address

## Step-by-step

The following steps describe how to integrate the Google Address Validation API with the Commerce boilerplate template using the provided address autocomplete implementation.

### Prerequisites

For this how-to, you must have a valid Google API key. [Use API keys](https://developers.google.com/maps/documentation/javascript/get-api-key) describes the process to obtain and set up this key.

### Download and configure the address autocomplete implementation

1. **Download the implementation:**

   Copy the `address-autocomplete.js` file from `/public/samples/address-autocomplete.js` in this documentation repository to your project directory.

2. **Replace the API key placeholder:**

   Open the `address-autocomplete.js` file and replace `ADD-YOUR-GOOGLE-API-KEY-HERE` with your actual Google API key:

   ```javascript
   const CONFIG = {
       googleApiKey: 'YOUR_ACTUAL_GOOGLE_API_KEY',
       // ... rest of configuration
   };
   ```

### Import and initialize the autocomplete service

In your `commerce-checkout.js` file, make the following changes to enable address autocomplete:

1. **Import the autocomplete service:**

   ```javascript
   import { initializeAutocompleteWhenReady } from './address-autocomplete.js';
   ```

2. **Initialize the autocomplete in the `initializeCheckout` function:**

   ```javascript
   const initializeCheckout = async () => {
     // ... existing checkout initialization code ...

     // Initialize address autocomplete for shipping form
     const shippingContainer = document.querySelector('[data-commerce-checkout-shipping]');
     if (shippingContainer) {
       initializeAutocompleteWhenReady(shippingContainer, 'input[name="street"]');
     }

     // ... rest of initialization code ...
   };
   ```

The `initializeAutocompleteWhenReady` function automatically:

- Waits for the address form to be rendered
- Attaches autocomplete functionality to the street input field
- Handles form field population when an address is selected
- Manages Google Maps API loading and initialization

## Example

The complete address autocomplete implementation is available in `/public/samples/address-autocomplete.js`. This implementation includes:

- **AddressAutocompleteService class**: Handles Google Places API integration
- **initializeAutocompleteWhenReady function**: Utility function for easy integration
- **Automatic form field population**: Populates street, city, country, and postal code fields
- **Keyboard navigation**: Arrow keys, Enter, and Escape support
- **Error handling**: Graceful fallback when Google Maps API is unavailable

For additional customization options and advanced usage, see the implementation comments in the sample file.

## Related

- [AddressValidation container](../api-reference/dropins/checkout/containers/address-validation.md) — reference for the validation UI.
- [Validate a shipping address](./validate-shipping-address.md) — a related address task.
