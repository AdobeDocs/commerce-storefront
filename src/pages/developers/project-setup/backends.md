---
title: Backend options
description: Identify your Commerce backend, confirm licensing, and follow the
  setup requirements for Adobe Commerce as a Cloud Service or Adobe Commerce
  Optimizer.
---

# Backend options

The storefront supports a few backend types, each with its own prerequisites, so follow only the path that matches your project. Choosing the wrong type leads to misleading signals. For example, GitHub and DA.live look healthy, but previews or drop-ins fail. As a result, you might install packages your license does not require.

For authoring storefront pages, see [Document Authoring Quick Start](../../authors/getting-started/document-authoring.md). This page covers the Commerce backend the storefront connects to.

All drop-in components require an Adobe Commerce as a Cloud Service or Adobe Commerce Optimizer license. Adobe Commerce on Cloud and on-premises customers who add an Adobe Commerce Optimizer license get drop-in support as part of that license. There is no separate "B2B backend" type.

Follow the setup path for the platform that handles your shopping operations:

- Adobe Commerce as a Cloud Service supplies managed catalog services and transactional operations.
- Adobe Commerce on Cloud or on-premises with an Adobe Commerce Optimizer license requires setup on the existing Adobe Commerce deployment.
- Adobe Commerce Optimizer with a third-party commerce platform requires catalog configuration and a project-specific integration for shopping operations.

Adobe Commerce Optimizer does not replace the platform that handles cart, checkout, customer accounts, and orders. Its managed catalog services do not make the existing platform's prerequisites automatic.

<InlineAlert slots="heading, text1, text2" variant="info" />

### Related documentation

This page covers Commerce backends only. For Adobe Commerce product help (Admin, deployments, merchandising services, integrations), start from [Adobe Commerce documentation](https://experienceleague.adobe.com/en/docs/commerce) on Experience League.

For pages and blocks on DA.live, see [Document Authoring documentation](https://docs.da.live/) or [Document Authoring Quick Start](../../authors/getting-started/document-authoring.md).

## Which backend do you have?

| Feature                     | Adobe Commerce on Cloud or on-premises with Adobe Commerce Optimizer                                | Adobe Commerce as a Cloud Service                                                  | Adobe Commerce Optimizer with a third-party platform                            |
| --------------------------- | --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| License includes Storefront | Yes, through Adobe Commerce Optimizer                                                               | Yes                                                                                | Yes                                                                             |
| Setup                       | Configure the existing Commerce deployment and the selected catalog services.                       | Adobe manages platform packages; your team configures the storefront and services. | Configure catalog ingestion and the third-party shopping integration.           |
| Shopping operations         | Existing Adobe Commerce deployment                                                                  | Adobe Commerce as a Cloud Service                                                  | Existing third-party platform                                                   |
| Version                     | See supported versions in [Compatibility Package](../configuration/compatibility-package/index.md). | Adobe-managed continuous release                                                   | Adobe-managed catalog services; the existing platform has its own requirements. |

<InlineAlert slots="heading, text1" variant="info" />

### PaaS + Adobe Commerce Optimizer Connector

The Adobe Commerce Optimizer Connector syncs catalog and pricing data from Adobe Commerce on Cloud or on-premises into Adobe Commerce Optimizer. You install a PHP extension on the Adobe Commerce platform, and then use the Adobe Commerce Optimizer Studio to configure catalogs, product discovery, merchandising, and other storefront settings. See the [Adobe Commerce Optimizer Connector documentation](https://experienceleague.adobe.com/en/docs/commerce/aco-optimizer-connector/overview) for setup instructions.

## Prerequisites by backend

Read the requirements for the platform that handles shopping operations. Projects using Adobe Commerce Optimizer must also read its catalog and integration requirements. Existing Adobe Commerce on Cloud or on-premises deployments still need the manual checklist.

### Commerce Platform-as-a-Service (PaaS)

#### Product license

Adobe Commerce on Cloud or on-premises. The Magento Open Source edition (Adobe's open-source e-commerce platform, which is a separate product from Adobe Commerce) is not supported. A PaaS license alone does not include drop-in components. To use drop-ins on PaaS, you must also hold an Adobe Commerce Optimizer license (see [Adobe Commerce Optimizer](#adobe-commerce-optimizer)).

#### Version

Use a supported Adobe Commerce release listed in [Compatibility Package](../configuration/compatibility-package/index.md). Check that page for version-specific installation instructions.

#### Required packages and services

Manual installation is required. See [PaaS: required packages and services](#paas-required-packages-and-services) below for step-by-step instructions.

<InlineAlert slots="heading, text1" variant="info" />

### Luma Bridge and Adobe Commerce Optimizer

Luma Bridge is a PHP module on Commerce (PaaS). It reads session cookies that EDS drop-ins set, so Luma pages can share cart and sign-in state with EDS. It works with or without Adobe Commerce Optimizer, and it does not connect directly inside drop-in code. If you use the Adobe Commerce Optimizer Connector, Luma Bridge can still share sessions while you migrate. See [Luma Bridge](../configuration/luma-bridge.md).

### Adobe Commerce as a Cloud Service

#### Product license

Adobe Commerce as a Cloud Service (license includes Storefront)

Merchandising Services with composable catalog data model (CCDM) is included in this license. It does not require a separate Adobe Commerce Optimizer purchase, entitlement, or tenant.

#### Requirements

Adobe manages the platform packages and hosted services. Your team still configures the storefront connection and the catalog or merchandising settings required by the project.

For catalog data, Adobe Commerce as a Cloud Service supports Storefront Services or Merchandising Services. Merchandising Services uses the composable catalog data model (CCDM) and `AC-*` catalog headers. Follow [Merchandising Services configuration](./commerce-configuration.md#headers) rather than copying the `Magento-*` storefront services headers.

Confirm the catalog model with the team that provisions your instance:

- **New instances:** The available catalog-model choices depend on when your organization started using Adobe Commerce as a Cloud Service. Once CCDM is enabled for an instance, it cannot be disabled.
- **Existing instances:** The catalog model does not change automatically. At general availability, an instance using the original catalog-services model cannot be migrated to Merchandising Services.

See [Merchandising Services availability and migration](https://experienceleague.adobe.com/en/docs/commerce/cloud-service/merchandising-services#availability-and-migration) for provisioning defaults and choices.

To connect your storefront, continue with [Storefront configuration](./commerce-configuration.md).

### Adobe Commerce Optimizer

#### Product license

Adobe Commerce Optimizer (license includes Storefront)

#### Requirements

Adobe manages the catalog and product-discovery service. Your team configures catalog ingestion and the connection from the storefront. Shopping operations still require a transactional platform:

- For Adobe Commerce on Cloud or on-premises, complete [PaaS: required packages and services](#paas-required-packages-and-services). If catalog data is synchronized into Adobe Commerce Optimizer, follow the [Adobe Commerce Optimizer Connector requirements](https://experienceleague.adobe.com/en/docs/commerce/aco-optimizer-connector/overview).
- For a third-party commerce platform, confirm the project-specific cart, checkout, and account integration with its owner. Connecting the catalog alone does not complete that integration.

<InlineAlert slots="heading, text1" variant="info" />

### Adobe Commerce Optimizer + PaaS

If you are on Commerce on Cloud or on-premises with an existing Luma storefront and add Adobe Commerce Optimizer, you can use [Luma Bridge](../configuration/luma-bridge.md) to share sessions between EDS and Luma's cart, checkout, and account pages while content and marketing move to Edge Delivery first.

## PaaS: required packages and services

Complete this checklist when Adobe Commerce on Cloud or on-premises handles shopping operations, including projects that use Adobe Commerce Optimizer for catalog data. Adobe Commerce as a Cloud Service manages its platform packages instead. Third-party transactional platforms need their own integration checklist.

### Minimum checklist before you create a storefront

Before Site Creator, manual configuration, or local preview can rely on Commerce APIs, confirm these items on Commerce on Cloud and on-premises:

- Confirm the supported Adobe Commerce version and drop-in licensing in [Compatibility Package](../configuration/compatibility-package/index.md) and [Licensing requirements](../dropins/licensing/index.md). Magento Open Source is not supported for this storefront path.
- Confirm that the Storefront Compatibility package is installed on the Adobe Commerce deployment. See [Manual installation](../configuration/compatibility-package/install.md).
- For a B2B storefront, confirm the additional requirements in [B2B Compatibility Package](../configuration/compatibility-package/b2b.md).
- Confirm the catalog services and data-ingestion path with the project owner. For catalog synchronization into Adobe Commerce Optimizer, use the [Adobe Commerce Optimizer Connector](https://experienceleague.adobe.com/en/docs/commerce/aco-optimizer-connector/overview). Where the project uses Catalog Service, Live Search, or Product Recommendations, follow their applicable service requirements.

The Commerce Services Connector and Adobe Commerce Optimizer Connector have different roles. Do not assume that setting up one completes the other. [Commerce services at a glance](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/architecture/commerce-services-and-backends/) explains those relationships.

### Storefront Compatibility package

Your storefront repo still uses npm for JavaScript drop-ins, but these modules run as PHP on the Commerce server. To learn how Commerce services fit together, see [Commerce services](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/architecture/commerce-services-and-backends/#commerce-services).

### Storefront services

Catalog Service, Services Connector, Live Search, and Product Recommendations are covered on Adobe Experience League and in [Commerce services](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/architecture/commerce-services-and-backends/#commerce-services). Data Connection is optional and comes from a separate product, Adobe Experience Platform.

Headless storefronts must send the required [storefront events](https://developer.adobe.com/commerce/services/shared-services/storefront-events/) for Live Search and Product Recommendations. The Adobe Experience League topics in the table cover setup and headless data requirements. On Edge Delivery Services, implement storefront events with the Adobe Client Data Layer and [Analytics](../production/instrumentation.md).

| Service                            | Documentation                                                                                                                                                                                                                                                                                                                                                                    |
| ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Data Connection                    | [Data Connection page](https://experienceleague.adobe.com/en/docs/commerce/data-connection/overview)                                                                                                                                                                                                                                                                             |
| Adobe Commerce Optimizer Connector | [Adobe Commerce Optimizer Connector overview](https://experienceleague.adobe.com/en/docs/commerce/aco-optimizer-connector/overview)                                                                                                                                                                                                                                              |
| Services Connector                 | [Commerce Services Connector](https://experienceleague.adobe.com/en/docs/commerce-merchant-services/user-guides/integration-services/saas)                                                                                                                                                                                                                                       |
| Catalog Service                    | [Catalog Service page](https://experienceleague.adobe.com/en/docs/commerce/catalog-service/guide-overview)                                                                                                                                                                                                                                                                       |
| Live Search                        | [Live Search page](https://experienceleague.adobe.com/en/docs/commerce/live-search/overview); [Headless data collection](https://experienceleague.adobe.com/en/docs/commerce/live-search/workspace#data-collection)                                                                                                                                                              |
| Product Recommendations            | [Product Recommendations page](https://experienceleague.adobe.com/en/docs/commerce/product-recommendations/guide-overview); [Headless integration](https://experienceleague.adobe.com/en/docs/commerce/product-recommendations/getting-started/headless) · [Drop-in setup](https://experienceleague.adobe.com/en/tools/commerce-storefront/how-tos/add-product-recommendations/) |

<InlineAlert slots="heading, text1" variant="warning" />

### Multiple stores in one Commerce environment

If you are migrating only one store to Edge Delivery Services in a shared Commerce environment, contact Adobe Commerce Support to ensure that Live Search stays active without disabling Elasticsearch for your other stores.

## Backend topology

Use this additional diagram when an existing Adobe Commerce deployment remains part of the project. The Adobe Commerce Optimizer Connector synchronizes its catalog and pricing data into Adobe Commerce Optimizer.

The Luma Bridge is optional and applies only when classic Luma pages and Edge Delivery pages must share the cart and sign-in session during migration. It is not required for a new storefront without Luma pages. For the normal storefront runtime model, see [Commerce services at a glance](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/architecture/commerce-services-and-backends/).

![Adobe Commerce as a Cloud Service supplies catalog and shopping operations. With Adobe Commerce Optimizer, catalog requests go to its services while shopping operations remain on the existing platform. This diagram shows the Adobe Commerce platform path. Luma Bridge shares sessions with Luma during a phased migration, and the Adobe Commerce Optimizer Connector synchronizes catalog and pricing data.](../images/ee06640b3c6e-diagram.png)

Adobe Commerce as a Cloud Service supplies catalog and shopping operations. With Adobe Commerce Optimizer, catalog requests go to its services while shopping operations remain on the existing platform. This diagram shows the Adobe Commerce platform path. Luma Bridge shares sessions with Luma during a phased migration, and the Adobe Commerce Optimizer Connector synchronizes catalog and pricing data.

## Next steps

After confirming your prerequisites, create your storefront and connect it to Commerce.

[Create a storefront](../getting-started/create-storefront.md)

Create or reuse a template-based repository, connect Code Sync, and provision starter content with Site Creator.

[Storefront configuration](./commerce-configuration.md)

Endpoints, headers, and config.json for your backend.

After the connection is configured, use [Verify your storefront setup](./verify-setup.md) to confirm that content, catalog data, and the required shopping features work.
