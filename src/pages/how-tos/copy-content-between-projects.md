---
title: Copy content between Document Authoring projects
description: Copy content between DA.live projects (for example, staging to
  production), then preview and publish with Traverse, Import, and Bulk
  Operations.
---

# Copy content between Document Authoring projects

To migrate content from one Document Authoring project to another, you use the Traverse, Import, and Bulk Operations apps. This page shows you how.

![Migrate content between Document Authoring projects.](./images/c8a7af16b81e-MigrationProcess.png)

Migrate content between Document Authoring projects.

## Before you start

You'll need:

- Write access to both projects on DA.live
- The organization and site path for each project (for example, `/acme/storefront-staging` and `/acme/storefront`)
- A target project that already exists with the right GitHub repository and Commerce backend
- Permission to preview and publish on the target, or a developer who can run Bulk Operations for you

## Step-by-step

### Traverse the source project

1. Open [DA.live](https://da.live/), select **Apps**, and open **Traverse**.

2. Enter the source path `/organization/site` (for example, `/acme/storefront-staging`). Start with `/`.

3. Select **Crawl**, then **Copy list**.

![Traverse your source project.](./images/3976c262420d-TraverseSourceProject.png)

Traverse your source project.

### Import into the target project

<InlineAlert slots="heading, text1" variant="warning" />

### Caution

Import overwrites any file in the target project that has the same name as a file in your list. Review your list before you run it and move any files you want to keep to a different folder in the target project so you can copy them back later as needed.

1. Open **Import** from **Apps** ([da.live/apps/import](https://da.live/apps/import)).

2. Paste the file paths from the Traverse into **By Url**.

3. In the **Into** field, enter your organization and target site name (for example, `acme` and `storefront`).

4. Select the **Import** button.

![Import your content into the target project.](./images/519085fd019e-ImportContent.png)

Import into the target project.

### Traverse the target project

1. Open the **Traverse** app again.

2. Enter the target path (for example, `/acme/storefront`).

3. Select the **Crawl** button, then the **Copy list** button. Use this target list in Bulk Operations, not the source list.

![Traverse your target project.](./images/2ab1e8d378d5-TraverseTargetProject.png)

Traverse the target project.

### Preview and publish

1. Open the **Bulk Operations** app from **Apps**.

2. Paste the target Traverse list into the **URLs** field.

3. Choose **Preview**, then select **Submit**. Spot-check home, product list, cart, and checkout on the preview site.

4. Choose **Publish**, then select **Submit**. Confirm the live site.

![Preview and publish on the target site.](./images/7e80fe4bb6ad-BulkOperations.png)

Preview and publish on the target site.

## Verify

- Open migrated content in [DA.live](https://da.live/) and on the preview site.
- Spot check the home (index) page, product list page, product detail page, cart page, and checkout page.

## Reference

### What Import copies

The **Traverse** app lists page paths in a project. The **Import** app copies only the paths you paste from that list. A typical crawl lists storefront documents such as `cart.html` and `checkout.html`, not every image or label sheet file.

Import does not copy storefront code, Commerce catalog data, or shopper cart session data in Commerce. After Import, you still run the **Bulk Operations** app so the preview and live sites show the update.

### Images and media

When you import a path, you copy the page content and the image references inside that page. Traverse does not list a top-level `media` folder or hidden asset folders. Add `media/...`, sheet, or JSON paths to your list when you need them.

If you see a broken image on the target preview site, the page references a media path (for example, `/media/hero.png`) that was not imported. Add that path to the Import list and run Import again, or upload the file in the target project on DA.live. See [Working with media](https://docs.da.live/authors/guides/adding-media) on docs.da.live.

### If button labels or URLs look wrong

Review [placeholder sheets](../authors/authoring/placeholder-sheets.md) (label text for cart, checkout, and other blocks) and `redirects.json` for URL-forwarding rules.

### Troubleshooting

| Symptom                  | What to try                                                             |
| ------------------------ | ----------------------------------------------------------------------- |
| Crawl returns nothing    | Start the path with `/`. Confirm you have access to the project folder. |
| Import fails             | Confirm access to both projects.                                        |
| Broken images on preview | Add missing `media/...` paths to the Import list and import again.      |
| Live site unchanged      | Run **Publish** after **Preview**.                                      |

## Related topics

- [Traversing a Content Tree](https://docs.da.live/authors/guides/apps/content-tree) (docs.da.live)
