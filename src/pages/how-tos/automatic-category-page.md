---
title: Generate category pages programmatically
description: Learn how to generate category (product listing) page documents
  with a script, push them to Document Authoring, and publish them through the
  Edge Delivery Services pipeline.
---

# Generate category pages programmatically

## What you'll edit or create

- Create a Node.js generation script
- Create the `product-list-page` block
- Create the `metadata` block

When you need more category pages than are practical to create with the [manual how-to](./manual-category-page.md), but the automated [AEM Commerce Prerender](../developers/production/seo/aem-prerender.md) solution doesn't fit your catalog's scale or requirements, you can generate the pages with a script. You produce the same category document — a `product-list-page` block plus a `metadata` block — but instead of authoring it in [Document Authoring](https://docs.da.live/), you build it from a template, push it to Document Authoring through its Source API, and publish the path through the Edge Delivery Services pipeline.

This is a developer workflow: you write and run the script, and you own when it runs again.

<InlineAlert slots="heading, text1" variant="info" />

### How this differs from prerendering

The [prerender solution](../developers/production/seo/aem-prerender.md) publishes category HTML as a [Bring Your Own Markup](https://www.aem.live/developer/byom) overlay and detects catalog changes for you. This approach instead creates a real, editable Document Authoring document, and there is no change detection — you re-run the script (or schedule it) to refresh a page. That trade is what lets you sidestep the prerender limits: you control the catalog query, the pagination, and the content that goes on each page.

## What you'll build

By the end of this how-to, you'll have:

- A Node.js script that fetches category data from Adobe Commerce and builds a Document Authoring source document containing a `product-list-page` block and a `metadata` block.
- A call to the Document Authoring Source API that creates the document at your chosen path.
- A call to the AEM Admin API that previews and publishes that path, making the category page live.

## Prerequisites

Before starting this how-to, make sure you have:

- A working [Commerce storefront](../developers/getting-started/create-storefront.md) on Edge Delivery Services
- Comfort writing and running a JavaScript (Node.js) script
- Access to your Commerce catalog's GraphQL endpoint — Catalog Service (Adobe Commerce as a Cloud Service or PaaS) or the Merchandising Services API (Adobe Commerce Optimizer)
- An Adobe IMS bearer token for the Document Authoring Source API and one for the AEM Admin API (see Step 4 for how to generate these)

## How it works

Your script fetches category data from Adobe Commerce, builds a Document Authoring document from a template containing the `product-list-page` and `metadata` blocks, then publishes it through the Document Authoring and Edge Delivery Services APIs — the same preview/publish pipeline the rest of your site uses. The tasks below walk through each part in detail.

Re-run the script whenever the category or its metadata changes. The output is a normal Document Authoring document, so an author can still open and edit it afterward.

### Step 1: Fetch category data from Commerce

Query your Commerce backend for the category and the products you want to list. Use your own query — `YOUR_CATALOG_QUERY` below stands in for it.

```js
// Adobe Commerce as a Cloud Service / PaaS + Catalog Service: post to your Catalog Service GraphQL endpoint.
// Adobe Commerce Optimizer: post to your Merchandising GraphQL endpoint with your Optimizer headers.
const response = await fetch(CATALOG_ENDPOINT, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    // ...your store/context headers...
  },
  body: JSON.stringify({
    query: YOUR_CATALOG_QUERY,
    variables: { categoryPath },
  }),
});

const { data } = await response.json();
```

For ready-made category queries — fetching categories, the category tree, and product listing data by category path — see the queries in the [aem-commerce-prerender repository](https://github.com/adobe-rnd/aem-commerce-prerender/blob/main/actions/queries.js) (`actions/queries.js` on `main`), such as `CategoriesQuery`, `CategoryTreeQuery`, `CategoryTreeBySlugsQuery`, and `PlpProductSearchQuery`. For the schema each backend exposes, see the [Catalog Service GraphQL schema](https://developer.adobe.com/commerce/webapi/graphql/schema/catalog-service/) (Adobe Commerce as a Cloud Service and PaaS) or the [Merchandising Services API guide](https://developer.adobe.com/commerce/services/optimizer/merchandising-services/) (Adobe Commerce Optimizer).

### Step 2: Build the document from a template

Render the category data into a Document Authoring source document. A DA source document is HTML with a specific shape: a `<body>` holding `<header>`, `<main>`, and `<footer>`, where `<main>` contains one or more sections (each a `<div>`). A block is a `<div>` whose class is the block name, with one `<div>` per row and one `<div>` per cell. This markup is the same as what Edge Delivery Services serves, so you can confirm the exact structure for any page by appending `.plain.html` to its URL.

Produce the same two blocks the [manual how-to](./manual-category-page.md) describes — a `product-list-page` block bound to the category through `urlPath`, and a `metadata` block for SEO.

```html
<body>
  <header></header>
  <main>
    <div>
      <div class="product-list-page">
        <div>
          <div>urlPath</div>
          <div>apparel</div>
        </div>
      </div>
      <div class="metadata">
        <div>
          <div>title</div>
          <div>Apparel</div>
        </div>
        <div>
          <div>description</div>
          <div>Shop the apparel collection.</div>
        </div>
        <div>
          <div>json-ld</div>
          <div>{ "@context": "https://schema.org", ... }</div>
        </div>
      </div>
    </div>
  </main>
  <footer></footer>
</body>
```

Fill the values from the data you fetched in Step 1 — the category's `urlPath`, title, description, and structured data. For the full list of metadata properties, see [Page metadata](../authors/authoring/page-metadata.md). Generate one canonical document per category.

[//]: # "TODO: Add link to SSR and Crawlability document when published."

### Step 3: Create the document in Document Authoring

Post the document to the [Document Authoring Source API](https://docs.da.live/developers/api/source). The path you post to becomes the document location in your content tree and the page URL — a document at `/foo/apparel.html` is served at `/foo/apparel`.

```js
const form = new FormData();
form.append('data', new Blob([documentHtml], { type: 'text/html' }));

// path must include the file extension, e.g. apparel.html
await fetch(`https://admin.da.live/source/${org}/${repo}/${path}.html`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${DA_TOKEN}` },
  body: form,
});
```

### Step 4: Publish the path through Edge Delivery Services

Creating the source document in DA doesn't make it live. Publish it the same way the rest of your site publishes: call the [AEM Admin API](https://www.aem.live/docs/admin.html) to preview the path first, then publish it.

```js
const base = `https://admin.hlx.page`;
const opts = {
  method: 'POST',
  // The AEM Admin API expects the token in both headers.
  headers: {
    Authorization: `Bearer ${AEM_TOKEN}`,
    'x-content-source-authorization': `Bearer ${AEM_TOKEN}`,
  },
};

// Preview, then publish. ref is your branch, typically "main".
await fetch(`${base}/preview/${org}/${site}/${ref}/${path}`, opts);
await fetch(`${base}/live/${org}/${site}/${ref}/${path}`, opts);
```

The preview call pulls your new document into the preview environment, and the live call copies it to production and purges the CDN. After the live call succeeds, the category page is served at its path.

<InlineAlert slots="heading, text1, text2, text3, text4" variant="info" />

### Getting DA_TOKEN and AEM_TOKEN

Both are Adobe IMS bearer tokens — the same kind of credential, but authorized separately in each system.

For a one-off script, generate a token quickly with [da-auth-helper](https://github.com/adobe-rnd/da-auth-helper): `npx github:adobe-rnd/da-auth-helper token` opens a browser to sign in once, then prints a token you can reuse until it expires.

For a scheduled script — a cron job or a scheduled App Builder action — use a dedicated system-to-system credential instead of a personal login. Create an Adobe Developer Console project with the Edge Delivery Services API card, using an OAuth Server-to-Server credential, then exchange it for a token with the IMS `client_credentials` grant. Before the token works, authorize the technical account's email in the DA Permissions App for Document Authoring and the AEM User Admin Tool for the AEM Admin API. See [Setting up a Tech Account for the Edge Delivery Services API](https://main--aem-website--adobe.aem.page/examples/how-to-edge-delivery-services-api-card) for the full setup.

Treat both tokens like passwords: keep them out of source control.

### Step 5: Refresh when the catalog changes

Because there's no change detection, re-run the script to refresh a page after the category or its metadata changes. Run it on demand, or schedule it (for example, a cron job or a scheduled App Builder action) at whatever cadence your catalog needs. Re-posting to the same path overwrites the existing document, so manually authored changes do not persist. If authors change the pages manually, add a read/merge mechanism to this flow.

## Change a category page's URL

When you change the path your script generates for a category — for example, from `/apparel` to `/clothing` — publishing the new path is only part of the process. The old path keeps serving the old document until you remove it, and once removed it returns a 404 unless you redirect it. This error is the easiest one to make when you regenerate pages at new paths: the old URL gets orphaned, and you lose the inbound links and search equity pointing at it.

Whenever your generation logic changes a category's output path:

1. Generate and publish the document at the new path, following Steps 2–4.
2. Remove the old page: delete the old document from Document Authoring and unpublish its path through the AEM Admin API, so it's no longer served at the old URL.
3. Add a 301 redirect from the old path to the new one — for example, `/apparel` → `/clothing`.

You can automate the redirect in the same script: the `redirects` sheet is itself a Document Authoring resource, so append the old-to-new row and republish it. See [Redirects](../authors/publishing/redirects.md) and [Redirects on AEM.live](https://www.aem.live/docs/redirects) for the sheet format, then update your [sitemap](../authors/publishing/sitemaps.md).

<InlineAlert slots="heading, text1" variant="warning" />

### Never orphan the old URL

Every path your script stops generating should either still resolve or 301-redirect to its replacement. If you change a category's URL key without adding a redirect for the old path, shoppers and crawlers that follow existing links hit a 404. Make the redirect part of the same run that publishes the new path, not a manual afterthought.

## Which approach should you use?

| Approach                                                   | Best for                                                        | Change handling               |
| ---------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------- |
| [Prerender](../developers/production/seo/aem-prerender.md) | Most catalogs; hands-off category and product pages             | Automatic, on a fixed cadence |
| [Manually authored page](./manual-category-page.md)        | One or a few categories, or a page that needs custom content    | You edit the document         |
| Generate programmatically (this how-to)                    | Many category pages, or requirements the prerender limits block | You re-run the script         |
