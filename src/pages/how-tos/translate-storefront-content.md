---
title: Translate storefront content
description: Translate storefront documents into another language with Document
  Authoring, then hand off Commerce-specific checks to your developer.
---

# Translate storefront content

Translate storefront page documents with the Translate app in Document Authoring (DA.live), then review the translated content before publishing. Your development team handles the Commerce settings and storefront labels that need separate checks.

## Prerequisites

- Access to your storefront project in [Document Authoring](https://da.live/) and familiarity with [the document workflow](../authors/getting-started/document-authoring.md).
- Previewed or published source pages from the same site.
- A [multistore setup](../developers/configuration/multistore-setup.md) with the folder structure, store views, currency, and headers configured by your development team.

## Translation workflow

Collect the page URLs, create a translation project, and review the translated documents before transferring the Commerce checks.

![Workflow for localizing your storefront](./images/0ee4806dc594-localization-steps.png)

Workflow for localizing your storefront

## Translate English pages to French

This example translates English page content to French (`fr`). Replace the example organization and site path, `/acme/storefront`, with your project's path, and use a descriptive translation project title instead of `acme-storefront-fr`.

### Open your storefront apps

Start in the project that contains the pages to translate.

1. Open your storefront project in [Document Authoring](https://da.live/).
2. Select **Apps** from the left sidebar.

### Collect the page URLs

The Traverse app lists the pages in your project so you can choose which ones to translate.

1. Open the **Traverse** app.
2. On the **Crawl Tree** page, enter your organization and site path, such as `/acme/storefront`, including the leading slash (`/`).
3. Select **Crawl** to list the pages.
4. Select **Copy list** to copy the URLs to your clipboard.
5. Return to the **Apps** page.

### Validate the source pages

Create a translation project from the copied URLs. For the full workflow and current controls, see [Translation projects](https://www.aem.live/docs/ew/authoring/translation-projects).

1. Open the **Translate** app and start a new translation project.
2. On the **Setup basics** tab, enter a **Title**, such as `acme-storefront-fr`.
3. Paste the copied URLs into the **URLs** field.

   ### Note

   Exclude configuration files such as `metadata.json`, `redirects.json`, and `sitemap.json` unless your developer has asked you to include them. These are not ordinary page content.
4. Select **Validate sources**.
5. Review the URL statuses and deselect any pages that should not be translated.
6. Select **Confirm options**.

<InlineAlert slots="heading, text1" variant="info" />

### Translation services

The Translate app uses Google Translate by default. Your organization can configure another service. Ask your administrator about service choices and [translation configuration](https://www.aem.live/docs/ew/administering/set-up-translation).

### Translate the pages

On **Confirm options**, check the environment and conflict settings with your project administrator, especially if French content already exists. Projects with source sync or regional rollout include extra stages described in [Translation projects](https://www.aem.live/docs/ew/authoring/translation-projects).

1. Select **Translate** for French (`fr`) in the language options.
2. Select **Start project**.
3. If **Sync sources** appears, sync the pages into your site's source folder or skip that stage before continuing.
4. On **Translate sources**, select **Translate all**.
5. Select **Get status** to check translation progress.
6. If **Rollout locales** appears, complete the rollout to the selected locales.
7. Select **Complete project** after translation and any configured rollout are complete.

### Review the translated documents

When translation is complete, the French documents are available in the `fr` language folder.

1. Return to your storefront's content root.
2. Open the `fr` folder.
3. Open a document, such as `index`, and review the translated text and links.

## Check the result

Review representative pages in a storefront preview, including their text and links. Before publishing, ask your development team to use [Commerce localization tasks](../developers/dropins/localization/commerce-tasks.md) to prepare the storefront:

- Translate drop-in placeholder files for storefront labels and messages.
- Confirm that the content folders match the intended store views and multistore configuration.

After publishing, ask your development team to test product data, pricing, currency, and the store switcher for the target locale.

## Troubleshooting

For translation progress or project issues, see [Translation projects](https://www.aem.live/docs/ew/authoring/translation-projects). For untranslated storefront labels, incorrect product data, or currency issues, use [Troubleshooting Commerce-specific issues](../developers/dropins/localization/commerce-tasks.md#troubleshooting-commerce-specific-issues).

## More help on this topic

- [Translation and localization](https://www.aem.live/docs/translation-and-localization): Choose a language and region strategy for your content.
- [Store views](https://experienceleague.adobe.com/en/docs/commerce-admin/stores-sales/site-store/store-views): Understand Commerce store view configuration.
- [Configuration scope](https://experienceleague.adobe.com/en/docs/commerce-admin/config/scope-change): Understand how Commerce settings apply to store views.
