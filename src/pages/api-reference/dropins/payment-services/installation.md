---
title: Payment Services installation
description: Learn how to install the Payment Services drop-in component on your site.
---

# Payment Services installation

This guide explains how to install and configure the Payment Services drop-in component in your storefront.

## Onboard to Payment Services

Before you can use the Payment Services component in your storefront, you must [onboard](https://experienceleague.adobe.com/en/docs/commerce/payment-services/get-started/onboard) to Payment Services in the Adobe Commerce Admin.

<InlineAlert slots="heading, text1" variant="info" />

### Payment Services extension

The Payment Services drop-in requires the Payment Services extension version [2.15.0](https://experienceleague.adobe.com/en/docs/commerce/payment-services/release-notes#v2150) or higher. PaaS only

## Register your storefront domain with Apple

The following steps explain how to register your storefront domain with Apple, which is required to use Apple Pay.

### Download the file

*SaaS only*

Download the Apple Pay domain verification file.
[Click to download](https://paypalobjects.com/devdoc/apple-pay/well-known/apple-developer-merchantid-domain-association).

### Serve as binary content

*SaaS only*

Add the file to the following path in your storefront repository. Note the added `.bin` extension, which is currently the only way available in EDS to serve binary content.

```txt showLineNumbers=false
/.well-known/apple-developer-merchantid-domain-association.bin
```

### Set up URL redirect

*SaaS only*

Add a [redirect](https://www.aem.live/docs/redirects) to make the domain verification file accessible at `https://your-sandbox-domain.com/.well-known/apple-developer-merchantid-domain-association`.

| Source                                                    | Destination                                                    |
| --------------------------------------------------------- | -------------------------------------------------------------- |
| .well-known/apple-developer-merchantid-domain-association | /.well-known/apple-developer-merchantid-domain-association.bin |

<InlineAlert slots="heading, text1" variant="warning" />

### Sandbox only

Serving the file via a redirect works for sandbox domain registration, but not for production. In production, the file [must be served directly](#set-up-production-url-rewrite), without a redirect.

### Register sandbox domain

Contact your sales representative to register the sandbox domain with Apple.

### Set up production URL rewrite

*SaaS only*

Set up a [URL rewrite](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/content-delivery-network/#url-rewrites) at the CDN level to make the domain verification file directly accessible at [https://your-production-domain.com/.well-known/apple-developer-merchantid-domain-association](https://your-production-domain.com/.well-known/apple-developer-merchantid-domain-association), without redirects.

### Register production domain

Contact your sales representative to register the production domain with Apple.
