---
title: User Account Functions
description: API functions provided by the User Account drop-in for programmatic
  control and customization.
---

# User Account Functions

The User Account drop-in provides API functions that enable you to programmatically control behavior, fetch data, and integrate with Adobe Commerce backend services.

| Function                                                      | Description                                                                                                                                |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| [`createCompanyAddress`](#createcompanyaddress)               | Creates a company address in the company address book using the `CustomerAddressesModel` object.                                           |
| [`createCustomerAddress`](#createcustomeraddress)             | Creates an address for an existing customer using the `CustomerAddressesModel` object as an argument.                                      |
| [`deleteCompanyAddress`](#deletecompanyaddress)               | Deletes a company address by ID.                                                                                                           |
| [`getAdminAssistanceActions`](#getadminassistanceactions)     | Fetches a paginated list of administrator actions recorded during seller-assisted buying sessions.                                         |
| [`getAttributesForm`](#getattributesform)                     | Calls the `attributesForm` query to retrieve EAV attributes associated with customer and customer address frontend forms.                  |
| [`getCompanyAddressBook`](#getcompanyaddressbook)             | Retrieves the company address book for the current customer.                                                                               |
| [`getCompanyAddressBookConfig`](#getcompanyaddressbookconfig) | Retrieves the company address book configuration.                                                                                          |
| [`getCountries`](#getcountries)                               | Calls the countries query to retrieve a list of countries.                                                                                 |
| [`getCustomer`](#getcustomer)                                 | Retrieves the customer information for the logged-in customer.                                                                             |
| [`getCustomerAddress`](#getcustomeraddress)                   | Returns an array of addresses associated with the current customer.                                                                        |
| [`getCustomerCompanyContext`](#getcustomercompanycontext)     | Determines whether the customer has a company context.                                                                                     |
| [`getCustomerPaymentTokens`](#getcustomerpaymenttokens)       | Retrieves stored payment tokens for the logged-in customer via the `customerPaymentTokens query`.                                          |
| [`getCustomerRolePermissions`](#getcustomerrolepermissions)   | Retrieves and resolves the customer's company address role permissions.                                                                    |
| [`deletePaymentToken`](#deletepaymenttoken)                   | Removes a stored payment token using the `deletePaymentToken mutation`.                                                                    |
| [`getOrderHistoryList`](#getorderhistorylist)                 | Retrieves a list of customer orders asynchronously using the customer query.                                                               |
| [`getRegions`](#getregions)                                   | Calls the country query to retrieve a list of states or provinces for a specific country.                                                  |
| [`getStoreConfig`](#getstoreconfig)                           | Calls the `storeConfig` query to retrieve password requirements and the seller-assisted buying feature flag and consent checkbox settings. |
| [`removeCustomerAddress`](#removecustomeraddress)             | Removes an address associated with the current customer.                                                                                   |
| [`setDefaultCompanyAddress`](#setdefaultcompanyaddress)       | Sets a company address as the default by ID.                                                                                               |
| [`updateCompanyAddress`](#updatecompanyaddress)               | Updates a company address by ID.                                                                                                           |
| [`updateCustomer`](#updatecustomer)                           | Updates the logged-in customer.                                                                                                            |
| [`updateCustomerAddress`](#updatecustomeraddress)             | Updates an address associated with the current customer.                                                                                   |
| [`updateCustomerEmail`](#updatecustomeremail)                 | Updates the email address of the logged-in customer.                                                                                       |
| [`updateCustomerPassword`](#updatecustomerpassword)           | Updates the password of the logged-in customer.                                                                                            |

## createCompanyAddress

The `createCompanyAddress` function creates a company address in the company address book using the `CustomerAddressesModel` object as an argument. Use it in B2B flows where the customer manages company addresses.

```ts
const createCompanyAddress = async (
  address: CustomerAddressesModel
): Promise<CreateCompanyAddressResult>
```

| Parameter | Type                     | Req? | Description                                                                                                                                   |
| --------- | ------------------------ | ---- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `address` | `CustomerAddressesModel` | Yes  | The company address details, including street, city, region, country, postal code, and optional fields such as company name and phone number. |

### Events

Does not emit any drop-in events.

### Returns

Returns a `CompanyAddressModel` for the created company address.

## createCustomerAddress

The `createCustomerAddress` function creates an address for an existing customer using the `CustomerAddressesModel` object as an argument. The function calls the [createCustomerAddress](https://developer.adobe.com/commerce/webapi/graphql/schema/customer/mutations/create-address/) mutation.

```ts
const createCustomerAddress = async (
  address: CustomerAddressesModel
): Promise<string>
```

| Parameter | Type                     | Req? | Description                                                                                                                           |
| --------- | ------------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `address` | `CustomerAddressesModel` | Yes  | The new address details including street, city, region, country, postal code, and optional fields like company name and phone number. |

### Events

Does not emit any drop-in events.

### Returns

Returns `string`.

## deleteCompanyAddress

The `deleteCompanyAddress` function deletes a company address from the company address book. Pass the ID of the address to remove.

```ts
const deleteCompanyAddress = async (
  id: string
): Promise<DeleteCompanyAddressResult>
```

| Parameter | Type     | Req? | Description                              |
| --------- | -------- | ---- | ---------------------------------------- |
| `id`      | `string` | Yes  | The ID of the company address to delete. |

### Events

Does not emit any drop-in events.

### Returns

Returns a `boolean` that is `true` when the company address is deleted.

## getAdminAssistanceActions

The `getAdminAssistanceActions` function fetches a paginated list of administrator actions recorded during seller-assisted buying sessions. The [`SellerAssistedBuyingActivity`](./containers/seller-assisted-buying-activity.md) container uses this function internally to populate its activity grid.

```ts
const getAdminAssistanceActions = async (
  pageSize: number,
  currentPage: number
): Promise<AdminAssistanceActions | null>
```

| Parameter     | Type     | Req? | Description                        |
| ------------- | -------- | ---- | ---------------------------------- |
| `pageSize`    | `number` | Yes  | Number of items to fetch per page. |
| `currentPage` | `number` | Yes  | Page to fetch, starting at `1`.    |

### Events

Does not emit any drop-in events.

### Returns

Returns [`AdminAssistanceActions`](#adminassistanceactions) or `null` when the request fails or returns no data.

### Example

```js
import { getAdminAssistanceActions } from '@dropins/storefront-account/api.js';

const actions = await getAdminAssistanceActions(10, 1);

if (actions) {
  console.log('Total actions:', actions.totalCount);
  console.log('Total pages:', actions.pageInfo.totalPages);

  actions.items.forEach((item) => {
    console.log(`${item.date}: ${item.action} — ${item.details}`);
  });
}
```

## getAttributesForm

The `getAttributesForm` function calls the [attributesForm](https://developer.adobe.com/commerce/webapi/graphql/schema/attributes/queries/attributes-form/) query to retrieve EAV attributes associated with customer and customer address frontend forms. The `formCode` parameter must be one of the following values: `customer_account_create`, `customer_account_edit`, `customer_address_create`, or `customer_address_edit`.

```ts
const getAttributesForm = async (
  formCode: string
): Promise<AttributesFormModel[]>
```

| Parameter  | Type     | Req? | Description                                                                                                    |
| ---------- | -------- | ---- | -------------------------------------------------------------------------------------------------------------- |
| `formCode` | `string` | Yes  | One of "customer_account_create", "customer_account_edit", "customer_address_create", "customer_address_edit". |

### Events

Does not emit any drop-in events.

### Returns

Returns `AttributesFormModel[]`.

## getCompanyAddressBook

The `getCompanyAddressBook` function retrieves the company address book for the current customer.

```ts
const getCompanyAddressBook = async (): Promise<CompanyAddressBookModel>
```

### Events

Does not emit any drop-in events.

### Returns

Returns a `CompanyAddressBookModel`.

## getCompanyAddressBookConfig

The `getCompanyAddressBookConfig` function retrieves the company address book configuration, such as whether the company address book and custom company addresses are enabled.

```ts
const getCompanyAddressBookConfig = async (): Promise<CompanyAddressBookConfigModel>
```

### Events

Does not emit any drop-in events.

### Returns

Returns a `CompanyAddressBookConfigModel`.

## getCountries

The `getCountries` function calls the [countries](https://developer.adobe.com/commerce/webapi/graphql/schema/store/queries/countries/) query to retrieve a list of countries.

```ts
const getCountries = async (): Promise<{
  availableCountries: Country[] | [];
  countriesWithRequiredRegion: string[];
  optionalZipCountries: string[];
}>
```

### Events

Does not emit any drop-in events.

### Returns

```ts
Promise<{
  availableCountries: Country[] | [];
  countriesWithRequiredRegion: string[];
  optionalZipCountries: string[];
}>
```

See [`Country`](#country).

## getCustomer

The `getCustomer` function retrieves the customer information for the logged-in customer. The function calls the [customer](https://developer.adobe.com/commerce/webapi/graphql/schema/customer/queries/customer/) query.

```ts
const getCustomer = async (): Promise<CustomerDataModelShort>
```

### Events

Does not emit any drop-in events.

### Returns

Returns [`CustomerDataModelShort`](#customerdatamodelshort).

## getCustomerAddress

The `getCustomerAddress` function returns an array of addresses associated with the current customer. The function calls the [customer](https://developer.adobe.com/commerce/webapi/graphql/schema/customer/queries/customer/) query.

```ts
const getCustomerAddress = async (): Promise<
  CustomerAddressesModel[]
>
```

### Events

Does not emit any drop-in events.

### Returns

```ts
Promise<
  CustomerAddressesModel[]
>
```

See [`CustomerAddressesModel`](#customeraddressesmodel).

## getCustomerCompanyContext

The `getCustomerCompanyContext` function determines whether the customer has a company context. Use it to detect B2B customers before showing company-specific features.

```ts
const getCustomerCompanyContext = async (): Promise<boolean>
```

### Events

Does not emit any drop-in events.

### Returns

Returns a `boolean` that is `true` when the customer has a company context.

## getCustomerPaymentTokens

The `getCustomerPaymentTokens` function retrieves saved payment methods (vault tokens) for the logged-in customer. It calls the [\`customerPaymentTokens\`](https://developer.adobe.com/commerce/webapi/graphql/schema/checkout/queries/customer-payment-tokens/) query via the drop-in GraphQL client (GET, no cache), then transforms the results into display rows for the `PaymentMethods` container.

```ts
const getCustomerPaymentTokens = async (
  filterPaymentMethodCodes?: string[]
): Promise<StoredPaymentMethodDisplay[]>
```

| Parameter                  | Type       | Req? | Description                                                                                                |
| -------------------------- | ---------- | ---- | ---------------------------------------------------------------------------------------------------------- |
| `filterPaymentMethodCodes` | `string[]` | No   | When set, only tokens whose `payment_method_code` equals or starts with one of these strings are returned. |

### Events

Does not emit any drop-in events. To populate the `PaymentMethods` list from client-side data without calling this query, emit `account/customerPaymentTokens` on the event bus (see [Events](./events.md#accountcustomerpaymenttokens-listens)). This event is for display data only. Token removal still uses `deletePaymentToken`, not the bus.

### Returns

Returns [`StoredPaymentMethodDisplay[]`](#storedpaymentmethoddisplay).

## getCustomerRolePermissions

The `getCustomerRolePermissions` function retrieves and resolves the customer's role permissions for company address management.

```ts
const getCustomerRolePermissions = async (): Promise<ResolvedCompanyAddressPermissions>
```

### Events

Does not emit any drop-in events.

### Returns

Returns a `ResolvedCompanyAddressPermissions` object describing which company address actions the customer can perform.

## deletePaymentToken

The `deletePaymentToken` function removes a stored payment token for the logged-in customer. It calls the [deletePaymentToken](https://developer.adobe.com/commerce/webapi/graphql/schema/checkout/mutations/delete-payment-token/) mutation with the token `public_hash`.

The built-in [PaymentMethods](./containers/payment-methods.md) container calls this **only after** the shopper confirms removal in the confirmation dialog. If you call `deletePaymentToken` from your own code, the mutation runs immediately and there is no confirmation UI unless you implement it.

```ts
const deletePaymentToken = async (publicHash: string): Promise<boolean>
```

| Parameter    | Type     | Req? | Description                                                                                                            |
| ------------ | -------- | ---- | ---------------------------------------------------------------------------------------------------------------------- |
| `publicHash` | `string` | Yes  | Public hash of the token to remove (from `getCustomerPaymentTokens` or the **account/customerPaymentTokens** payload). |

### Events

Does not emit any drop-in events.

### Returns

Returns `true` when the mutation reports success, otherwise `false`.

## getOrderHistoryList

The `getOrderHistoryList` function is an asynchronous function that retrieves a list of customer orders using the [customer](https://developer.adobe.com/commerce/webapi/graphql/schema/customer/queries/customer/) query. It optionally takes parameters for pagination and filtering.

```ts
const getOrderHistoryList = async (
  pageSize: number,
  selectOrdersDate: string,
  currentPage: number
): Promise<OrderHistoryModel | null>
```

| Parameter          | Type     | Req? | Description                                                               |
| ------------------ | -------- | ---- | ------------------------------------------------------------------------- |
| `pageSize`         | `number` | Yes  | The maximum number of results to return at once. The default value is 20. |
| `selectOrdersDate` | `string` | Yes  | Represents a date filter for the orders.                                  |
| `currentPage`      | `number` | Yes  | The current page of the order history list. The default value is 1.       |

### Events

Does not emit any drop-in events.

### Returns

Returns [`OrderHistoryModel`](#orderhistorymodel) or `null`.

## getRegions

The `getRegions` function calls the [country](https://developer.adobe.com/commerce/webapi/graphql/schema/store/queries/country/) query to retrieve a list of states or provinces for a specific country.

```ts
const getRegions = async (
  countryCode: string
): Promise<RegionTransform[] | []>
```

| Parameter     | Type     | Req? | Description                    |
| ------------- | -------- | ---- | ------------------------------ |
| `countryCode` | `string` | Yes  | A two-letter ISO country code. |

### Events

Does not emit any drop-in events.

### Returns

Returns `RegionTransform[] | []`. See [`RegionTransform`](#regiontransform).

## getStoreConfig

The `getStoreConfig` function calls the [storeConfig](https://developer.adobe.com/commerce/webapi/graphql/schema/store/queries/store-config) query to retrieve details about password requirements. The response also includes the seller-assisted buying fields that control whether the feature is active and customize the consent checkbox shown to customers.

```ts
const getStoreConfig = async (): Promise<StoreConfigModel>
```

### Events

Does not emit any drop-in events.

### Returns

Returns [`StoreConfigModel`](#storeconfigmodel).

## removeCustomerAddress

The `removeCustomerAddress` function removes an address associated with the current customer. The function calls the [deleteCustomerAddress](https://developer.adobe.com/commerce/webapi/graphql/schema/customer/mutations/delete-address/) mutation.

```ts
const removeCustomerAddress = async (
  addressId: number
): Promise<boolean>
```

| Parameter   | Type     | Req? | Description                     |
| ----------- | -------- | ---- | ------------------------------- |
| `addressId` | `number` | Yes  | An internal ID for the address. |

### Events

Does not emit any drop-in events.

### Returns

Returns `boolean`.

## setDefaultCompanyAddress

The `setDefaultCompanyAddress` function sets a company address as the default. Pass the ID of the address to set as the default.

```ts
const setDefaultCompanyAddress = async (
  id: string
): Promise<SetDefaultCompanyAddressResult>
```

| Parameter | Type     | Req? | Description                                          |
| --------- | -------- | ---- | ---------------------------------------------------- |
| `id`      | `string` | Yes  | The ID of the company address to set as the default. |

### Events

Does not emit any drop-in events.

### Returns

Returns a `CompanyAddressModel` for the updated company address.

## updateCompanyAddress

The `updateCompanyAddress` function updates a company address in the company address book. Pass the address ID and the updated `CustomerAddressesModel` values.

```ts
const updateCompanyAddress = async (
  id: string,
  input: CustomerAddressesModel
): Promise<UpdateCompanyAddressResult>
```

| Parameter | Type                     | Req? | Description                              |
| --------- | ------------------------ | ---- | ---------------------------------------- |
| `id`      | `string`                 | Yes  | The ID of the company address to update. |
| `input`   | `CustomerAddressesModel` | Yes  | The updated company address details.     |

### Events

Does not emit any drop-in events.

### Returns

Returns a `CompanyAddressModel` for the updated company address.

## updateCustomer

The `updateCustomer` function updates the logged-in customer. The function calls the [updateCustomerV2](https://developer.adobe.com/commerce/webapi/graphql/schema/customer/mutations/update-v2/) mutation.

The `form` object keys are converted to snake_case using the `convertKeysCase` utility with specific mappings for `firstName`, `lastName`, `middleName`, and `custom_attributesV2`.

```ts
const updateCustomer = async (
  form: Record<string,
  string>
): Promise<string>
```

| Parameter | Type                     | Req? | Description                                                                                                  |
| --------- | ------------------------ | ---- | ------------------------------------------------------------------------------------------------------------ |
| `form`    | `Record<string, string>` | Yes  | The customer attributes to update, such as firstName, lastName, email, date of birth, and custom attributes. |

### Events

Does not emit any drop-in events.

### Returns

Returns `string`.

## updateCustomerAddress

The `updateCustomerAddress` function updates an address associated with the current customer. The function calls the [updateCustomerAddress](https://developer.adobe.com/commerce/webapi/graphql/schema/customer/mutations/update-address/) mutation.

The `forms` object includes an `addressId` (the ID of the address to update) and other address details as defined in `CustomerAddressesModel`.

```ts
const updateCustomerAddress = async (
  forms: ExtendedAddressFormProps
): Promise<string>
```

| Parameter | Type                       | Req? | Description                                                                                             |
| --------- | -------------------------- | ---- | ------------------------------------------------------------------------------------------------------- |
| `forms`   | `ExtendedAddressFormProps` | Yes  | The addressId and address attributes to update, such as street, city, region, country, and postal code. |

### Events

Does not emit any drop-in events.

### Returns

Returns `string`.

## updateCustomerEmail

The `updateCustomerEmail` function updates the email address of the logged-in customer. The function calls the [updateCustomerEmail](https://developer.adobe.com/commerce/webapi/graphql/schema/customer/mutations/update-email/) mutation.

```ts
const updateCustomerEmail = async (
  { email, password, }: { email: string; password: string; }
): Promise<string>
```

| Parameter  | Type     | Req? | Description                                                  |
| ---------- | -------- | ---- | ------------------------------------------------------------ |
| `email`    | `string` | Yes  | The new email address.                                       |
| `password` | `string` | Yes  | The customer's current password (used to verify the change). |

### Events

Does not emit any drop-in events.

### Returns

Returns `string`.

## updateCustomerPassword

The `updateCustomerPassword` function updates the password of the logged-in customer. The function calls the [changeCustomerPassword](https://developer.adobe.com/commerce/webapi/graphql/schema/customer/mutations/change-password/) mutation.

```ts
const updateCustomerPassword = async (
  { currentPassword, newPassword, }: ChangeCustomerPasswordProps
): Promise<string>
```

| Parameter         | Type     | Req? | Description                      |
| ----------------- | -------- | ---- | -------------------------------- |
| `currentPassword` | `string` | Yes  | The customer's current password. |
| `newPassword`     | `string` | Yes  | The new password.                |

### Events

Does not emit any drop-in events.

### Returns

Returns `string`.

## Data Models

The following data models are used by functions in this drop-in.

### Country

The `Country` object is returned by the following functions: [`getCountries`](#getcountries).

```ts
type Country = {
  value: string;
  text: string;
  availableRegions?: {
    id: number;
    code: string;
    name: string;
  }[];
};
```

### CustomerAddressesModel

The `CustomerAddressesModel` object is returned by the following functions: [`getCustomerAddress`](#getcustomeraddress).

```ts
interface CustomerAddressesModel {
  firstName?: string;
  lastName?: string;
  city?: string;
  company?: string;
  countryCode?: string;
  region?: { region: string; regionCode: string; regionId: string | number };
  telephone?: string;
  id?: string;
  vatId?: string;
  postcode?: string;
  street?: string;
  streetMultiline_2?: string;
  defaultShipping?: boolean;
  defaultBilling?: boolean;
  uid?: string;
}
```

### CustomerDataModelShort

The `CustomerDataModelShort` object is returned by the following functions: [`getCustomer`](#getcustomer).

```ts
interface CustomerDataModelShort {
  firstName: string;
  lastName: string;
  middleName: string;
  dateOfBirth: string;
  prefix: string;
  gender: 1 | 2 | string;
  suffix: string;
  email: string;
  createdAt: string;
  [key: string]: string | boolean | number;
}
```

### OrderHistoryModel

The `OrderHistoryModel` object is returned by the following functions: [`getOrderHistoryList`](#getorderhistorylist).

```ts
interface OrderHistoryModel {
  items: OrderDetails[];
  pageInfo: PaginationInfo;
  totalCount: number;
  dateOfFirstOrder: string;
}
```

### RegionTransform

The `RegionTransform` object is returned by the following functions: [`getRegions`](#getregions).

```ts
interface RegionTransform {
  text: string;
  value: string;
  id?: string | number;
}
```

### StoreConfigModel

The `StoreConfigModel` object is returned by the following functions: [`getStoreConfig`](#getstoreconfig).

```ts
interface StoreConfigModel {
  baseMediaUrl: string;
  minLength: number;
  requiredCharacterClasses: number;
  storeCode: string;
  shoppingAssistanceEnabled: boolean;
  shoppingAssistanceCheckboxTitle: string;
  shoppingAssistanceCheckboxTooltip: string;
}
```

The seller-assisted buying fields:

| Field                               | Type      | Description                                                                                                                                                                                                          |
| ----------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `shoppingAssistanceEnabled`         | `boolean` | `true` when seller-assisted buying is enabled at the store level. Controlled by the **Enable Extension** setting in the Admin. The seller-assisted buying containers use this value to show or hide feature content. |
| `shoppingAssistanceCheckboxTitle`   | `string`  | Label for the consent checkbox. Set by the **Title for Login as Customer opt-in checkbox** field in the Admin. Falls back to the dictionary value when not configured.                                               |
| `shoppingAssistanceCheckboxTooltip` | `string`  | Tooltip text for the consent checkbox. Set by the **Login as Customer checkbox tooltip** field in the Admin. Falls back to the dictionary value when not configured.                                                 |

### AdminAssistanceActions

The `AdminAssistanceActions` object is returned by the following functions: [`getAdminAssistanceActions`](#getadminassistanceactions).

```ts
interface AdminAssistanceActions {
  totalCount: number;
  items: AdminAssistanceAction[];
  pageInfo: AdminAssistanceActionsPageInfo;
}
```

### AdminAssistanceAction

Each item in the `items` array. The `action` field contains one of the action type keys defined for seller-assisted buying. See the [User Account dictionary](./dictionary.md) for the full list of action type keys and their default labels.

```ts
interface AdminAssistanceAction {
  action: string;
  date: string;
  details: string;
}
```

### AdminAssistanceActionsPageInfo

```ts
interface AdminAssistanceActionsPageInfo {
  currentPage: number;
  pageSize: number;
  totalPages: number;
}
```

### StoredPaymentMethodDisplay

The StoredPaymentMethodDisplay object is returned as list items by [`getCustomerPaymentTokens`](#getcustomerpaymenttokens). The same shape is also used as the typed payload for the `account/customerPaymentTokens` event when injecting a list via the event bus (see [Events](./events.md#typescript-declaration)). It aligns with the `PaymentMethods` / `PaymentCard` view model and includes `publicHash` for keys and for use with `deletePaymentToken`.

```ts
type StoredPaymentMethodDisplay = {
  publicHash: string;
  cardBrand: string;
  lastFourDigits: string;
  expired?: boolean;
  variant?: 'secondary' | 'primary';
};
```
