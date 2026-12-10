---
title: Price Book ID setup
description: Enable Adobe Commerce Optimizer Price Book ID functionality in your storefront.
---

# Price Book ID setup

This guide shows you how to enable Adobe Commerce Optimizer Price Book ID functionality in the Adobe Commerce boilerplate. Price Books in Adobe Commerce Optimizer allow you to deliver personalized pricing based on customer segments, contracts, or other business rules. A catalog view can define a default Price Book and may restrict which Price Books are allowed for that view. Customers can have their own assigned Price Books, which are used if they fall within the allowed Price Books for the catalog view.

Adobe Commerce Optimizer and Adobe Commerce as a Cloud Service projects that use Merchandising Services with the composable catalog data model (CCDM) both use price books. For either setup, set `headers.cs.AC-Price-Book-ID` when the catalog view has no default price book or when an override is needed. Without a default or a price book ID in the request, product prices are not shown. See [Price books](https://experienceleague.adobe.com/en/docs/commerce/optimizer/setup/pricebooks) to configure price book availability for a catalog view.

<InlineAlert slots="heading, text1" variant="warning" />

### Check which setup applies to you

- **Adobe Commerce Optimizer:** Follow every step on this page. The steps that send each signed-in customer's assigned price book are written for Adobe Commerce Optimizer.
- **Adobe Commerce as a Cloud Service with Merchandising Services (CCDM):** Set `headers.cs.AC-Price-Book-ID` in your storefront configuration when the catalog view has no default price book. See [Merchandising Services configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#merchandising-services-with-ccdm-context). The customer price book steps on this page are documented for Adobe Commerce Optimizer only.
- **Adobe Commerce as a Cloud Service with Storefront Services (original catalog model), or Adobe Commerce PaaS without Adobe Commerce Optimizer:** Price Book IDs don't apply. Pricing uses customer groups and shared catalogs. See [Storefront configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/) for your environment's options.

## Prerequisites

Before you begin, ensure you have:

- An active Adobe Commerce Optimizer subscription.
- The storefront is [configured to connect to Adobe Commerce Optimizer](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#headers).
- Access to your [boilerplate repository](https://github.com/hlxsites/aem-boilerplate-commerce) code.
- The [Auth drop-in](../../api-reference/dropins/user-auth/quick-start.md) installed and configured in your storefront.

## Enable Price Book ID

1. **Enable Adobe Commerce Optimizer in the Auth drop-in initializer**

   Open the [Auth drop-in initializer](../../api-reference/dropins/user-auth/initialization.md) file at `scripts/initializers/auth.js` and add the `adobeCommerceOptimizer: true` option:

   ```javascript
   // Initialize auth
   return initializers.mountImmediately(initialize, {
     langDefinitions,
     adobeCommerceOptimizer: true // Enable ACO
   });
   ```

2. **Replace the customer group header function**

   Open the main initializers file at `scripts/initializers/index.js` and replace the `setCustomerGroupHeader` function with the `setAdobeCommerceOptimizerHeader` function:

   ```javascript
   const setAdobeCommerceOptimizerHeader = (adobeCommerceOptimizer) => {
     if (adobeCommerceOptimizer?.priceBookId) {
       CS_FETCH_GRAPHQL.setFetchGraphQlHeader('AC-Price-Book-ID', adobeCommerceOptimizer.priceBookId);
     } else {
       CS_FETCH_GRAPHQL.removeFetchGraphQlHeader('AC-Price-Book-ID');
     }
   };
   ```

3. **Update the event listener**

   In the same `scripts/initializers/index.js` file, replace the `auth/group-uid` event listener with the `auth/adobe-commerce-optimizer` [event](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/events/):

   ```javascript
   events.on('auth/adobe-commerce-optimizer', setAdobeCommerceOptimizerHeader, { eager: true });
   ```

   The `{ eager: true }` option ensures the event handler executes immediately if the event has already been emitted. See [Event subscription options](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/events/#subscription-options) for more details.

4. **Test the implementation**

   After making these changes, verify that the Price Book ID header is being sent with GraphQL requests:

   - Log in to your storefront as a customer.
   - Open your browser's developer tools and navigate to the Network tab.
   - Look for GraphQL requests and verify the `AC-Price-Book-ID` header is present in the request headers.

## Troubleshooting

### Price Book ID header is not being sent

If the `AC-Price-Book-ID` header is not appearing in your GraphQL requests:

- Verify that `adobeCommerceOptimizer: true` is set in the Auth drop-in initializer.
- Confirm that the catalog view has a default Price Book configured in Adobe Commerce Optimizer.
- Verify that the customer has a valid Price Book assigned (or that the default Price Book for the catalog view is configured).
- Check the browser console for any JavaScript errors that might prevent the event from firing.

### Pricing is not changing

If the header is being sent but pricing remains unchanged:

- Verify that the default Price Book for the catalog view is correctly configured in Adobe Commerce Optimizer.
- If the customer has an assigned Price Book, confirm it is within the allowed Price Books for the catalog view.
- Confirm that your Adobe Commerce backend is configured to recognize and process the `AC-Price-Book-ID` [header](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#headers).
- Check that the Price Book has active pricing rules.

## How it works

When Adobe Commerce Optimizer is enabled:

1. A catalog view in Commerce Optimizer can define a default Price Book and may restrict which Price Books are allowed for that view.
2. The [Auth drop-in](../../api-reference/dropins/user-auth/index.md) emits the `auth/adobe-commerce-optimizer` event when a customer logs in.
3. The event includes the Price Book ID for the authenticated customer (if the customer has an assigned Price Book).
4. Adobe Commerce Optimizer validates that the Price Book for the customer is within the allowed Price Books for the catalog view. If valid, the Price Book for the customer is used. Otherwise, the default Price Book is used if one is configured for the catalog view.
5. The `setAdobeCommerceOptimizerHeader` function adds the `AC-Price-Book-ID` header to all GraphQL requests.
6. Adobe Commerce uses this header to return pricing specific to the determined Price Book.

<InlineAlert slots="heading, text1" variant="info" />

### Tip

The `eager: true` option ensures the event handler is registered before any authentication occurs, preventing race conditions. Learn more about [event subscription options](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/events/#subscription-options).

<InlineAlert slots="heading, text1" variant="info" />

### Note

A catalog view in Commerce Optimizer can define a default Price Book and may restrict which Price Books are allowed. Customers can have their own assigned Price Books. The `commerceOptimizer` GraphQL query returns the appropriate Price Book ID for the authenticated customer, ensuring it falls within the allowed Price Books for the catalog view. For more information about Commerce Optimizer setup, see the [Catalog view configuration](https://experienceleague.adobe.com/en/docs/commerce/optimizer/setup/catalog-view) documentation.

## Additional resources

- [Adobe Commerce Optimizer Price Books documentation](https://experienceleague.adobe.com/en/docs/commerce/optimizer/setup/pricebooks)
- [Storefront configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/)
- [Auth drop-in documentation](../../api-reference/dropins/user-auth/quick-start.md)
