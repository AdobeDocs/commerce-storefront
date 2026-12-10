---
title: Manual installation
description: Install the Storefront Compatibility Package with Composer on
  Commerce on Cloud or on-premises with Adobe Commerce Optimizer.
---

# Manual installation

On Commerce on Cloud or on-premises with Adobe Commerce Optimizer, install the B2C Storefront Compatibility Package with Composer on your Commerce server. If you use [B2B drop-ins](../../../api-reference/dropins-b2b/index.md), also install the Storefront Compatibility B2B Package (SCP-B2B) on the same instance after the B2C package. Not sure this is your path? See [Find your path](./index.md#find-your-path).

## Choose your B2C package

The package version must match your Adobe Commerce release. Use the version from this table in `composer require adobe-commerce/storefront-compatibility:VERSION`.

| Adobe Commerce      | Package version | Reference                                                                  |
| ------------------- | --------------- | -------------------------------------------------------------------------- |
| 2.4.9 (recommended) | `4.9.11`        | [GraphQL and REST changes](./v249.md)                                      |
| 2.4.8               | `4.8.36`        | [GraphQL and REST changes](../../../api-reference/package-archive/v248.md) |
| 2.4.7               | `4.7.25`        | [GraphQL and REST changes](../../../api-reference/package-archive/v247.md) |

<InlineAlert slots="heading, text1" variant="info" />

### Composer key requirements

To access the latest Storefront Compatibility Package, you must have either an Adobe Commerce Optimizer license for Commerce on Cloud or on-premises, or an Adobe Commerce as a Cloud Service license. Adobe Commerce on Cloud or on-premises without Optimizer is not supported. Magento Open Source instances are not supported.

## Install the B2C package

<Tab orientation="horizontal" slots="heading, content" repeat="2" variant="card-panels" />

### Commerce on Cloud

> 1. Change to your Commerce project directory.
>
> 2. Check out the environment branch you want to update.
>
>    ```bash
>    magento-cloud environment:checkout <environment-id>
>    ```
>
> 3. Add the package using the version from [Choose your B2C package](#choose-your-b2c-package).
>
>    ```bash
>    composer require adobe-commerce/storefront-compatibility:4.9.11
>    ```
>
>    Use `4.8.36` for Adobe Commerce 2.4.8.
>
>    Use `4.7.25` for Adobe Commerce 2.4.7.
>
> 4. Update package dependencies.
>
>    ```bash
>    composer update adobe-commerce/storefront-compatibility
>    ```
>
> 5. Commit and push so the cloud environment picks up `composer.json` and `composer.lock`.
>
>    ```bash
>    git add composer.json composer.lock
>    git commit -m "Add module"
>    git push origin <branch-name>
>    ```
>
>    To confirm the deployment succeeded, check the [Deploy log](https://experienceleague.adobe.com/en/docs/commerce-cloud-service/user-guide/develop/test/log-locations#deploy-log) in the Cloud console when the push finishes.

### On-premises

> 1. Add the package using the version from [Choose your B2C package](#choose-your-b2c-package).
>
>    ```bash
>    composer require adobe-commerce/storefront-compatibility:4.9.11
>    ```
>
>    Use `4.8.36` for Adobe Commerce 2.4.8.
>
>    Use `4.7.25` for Adobe Commerce 2.4.7.
>
> 2. Apply the module and clear the cache.
>
>    ```bash
>    bin/magento setup:upgrade && bin/magento cache:clean
>    ```

## Choose your B2B package

[B2B drop-ins](../../../api-reference/dropins-b2b/index.md) need SCP-B2B in addition to the B2C package. Adobe Commerce B2B must already be configured on your Commerce instance. SCP-B2B supports Adobe Commerce 2.4.7, 2.4.8 and 2.4.9 only.

Use the version from this table in `composer require adobe-commerce/storefront-compatibility-b2b:VERSION`. For GraphQL changes in the package, see [B2B Compatibility Package](./b2b.md).

| Adobe Commerce                               | Package version |
| -------------------------------------------- | --------------- |
| 2.4.9 (recommended)                          | `1.0.35`        |
| 2.4.8                                        | `1.0.35`        |
| 2.4.7 (support started from SCP-B2B v1.0.27) | `1.0.35`        |

<InlineAlert slots="heading, text1" variant="info" />

### Composer key requirements

To access the latest Storefront Compatibility B2B Package, you must have either an Adobe Commerce Optimizer license for Commerce on Cloud or on-premises, or an Adobe Commerce as a Cloud Service license — the same requirement as the Storefront Compatibility Package (B2C). PaaS-only and Magento Open Source instances are not supported.

## Install the B2B package

Install SCP-B2B only after the B2C Storefront Compatibility Package is on the instance.

<Tab orientation="horizontal" slots="heading, content" repeat="2" variant="card-panels" />

### Commerce on Cloud

> 1. Change to your Commerce project directory.
>
> 2. Check out the environment branch you want to update, if you have not already done so for the B2C package.
>
> 3. Add SCP-B2B using the version from [Choose your B2B package](#choose-your-b2b-package).
>
>    ```bash
>    composer require adobe-commerce/storefront-compatibility-b2b:1.0.35
>    ```
>
> 4. Update package dependencies.
>
>    ```bash
>    composer update adobe-commerce/storefront-compatibility-b2b
>    ```
>
> 5. Commit and push so the cloud environment picks up `composer.json` and `composer.lock`.
>
>    ```bash
>    git add composer.json composer.lock
>    git commit -m "Add B2B compatibility package"
>    git push origin <branch-name>
>    ```

### On-premises

> 1. Add SCP-B2B using the version from [Choose your B2B package](#choose-your-b2b-package).
>
>    ```bash
>    composer require adobe-commerce/storefront-compatibility-b2b:1.0.35
>    ```
>
> 2. Apply the module and clear the cache.
>
>    ```bash
>    bin/magento setup:upgrade && bin/magento cache:clean
>    ```

## Update the packages

Use these steps after your initial Composer install to move to a newer patch version. Check the [Storefront Compatibility Package changelog](../../../releases/changelog/storefront-compatibility-package.md) or [Storefront Compatibility B2B Package changelog](../../../releases/changelog/storefront-compatibility-b2b-package.md) before you update.

1. Update the B2C package:

   ```bash
   composer update adobe-commerce/storefront-compatibility
   ```

2. If you use B2B drop-ins, update the SCP-B2B package:

   ```bash
   composer update adobe-commerce/storefront-compatibility-b2b
   ```

3. Upgrade Commerce and clear the cache:

   ```bash
   bin/magento setup:upgrade && bin/magento cache:clean
   ```

## What's next

Continue through the rest of Commerce Backend setup for anything else your project needs: [Price Book ID setup](../price-book-setup.md) and [Multistore setup](../multistore-setup.md). If you're building a B2B storefront, also install the [B2B Compatibility Package](./b2b.md) on this same Commerce instance.
