---
title: Storefront authoring tools
description: Learn how Document Authoring, Experience Workspace, and your
  project's asset tools help you create and manage content for an Adobe Commerce
  storefront.
---

# Storefront authoring tools

Create and manage storefront page content with Document Authoring (DA.live) and Experience Workspace. The available blocks, images, and other media depend on your project's setup.

See [How a page comes together](./content-model.md) for how content authors and page designers combine content and code.

## DA.live (Document Authoring)

DA.live is the web application where content teams manage storefront documents. Each page document contains the text, images, and block settings that authors maintain separately from the storefront code.

To learn the document workflow, start with [Document Authoring](./document-authoring.md).

## Experience Workspace

Experience Workspace combines an AI Assistant with three views for editing the same page content:

- **AI Assistant:** Describe what you want to do in natural language. The assistant asks for confirmation before making changes or accessing resources.
- **Layout:** Edit content while viewing the page as shoppers will see it.
- **Content:** Edit the underlying document and its block tables.
- **Split:** Work with the layout and document side by side.

Open the assistant with **Show assistant panel** in the editor menu. If the panel and its icon are unavailable, the assistant may be disabled for your organization or site.

These views do not replace the storefront code that controls shopping behavior. Use your project's existing blocks and layout options, and ask your page designer or developer for changes that need code.

See [Experience Workspace](./visual-editing/experience-workspace.md) for storefront setup. For usage instructions, see the [AI assistant documentation](https://www.aem.live/docs/ew/authoring/assistant) and [page authoring documentation](https://www.aem.live/docs/ew/authoring/editing-docs).

## Digital assets management

Images and other media follow your team's asset workflow. If your storefront integrates Adobe Experience Manager (AEM) Assets, ask your project administrator which assets are available and what access you need.

See [AEM Assets integration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/aem-assets-configuration/) for the integration requirements. Asset integration is a project setup task, not a step to repeat for each page.

## Content and Commerce blocks

Within these tools, blocks organize text, images, and shopping features on a page. In **Content** view, block tables identify each block and contain its content and settings.

See [Content and Commerce blocks](../authoring/content-commerce-blocks.md) for the authoring model and [Block table structure](../authoring/block-tables.md) for the table format.

## Edge Delivery Services

Edge Delivery Services delivers storefront pages to shoppers. Preview changes to check the content and layout before publishing them to the live storefront.

To practice, ask your team for the DA.live content link, access to edit and preview, a test folder, and a category path that contains products. The storefront and its Commerce connection should already be configured.

Follow [Create your first commerce page](./create-commerce-page.md) to build a category page in **Content** view, preview it, and share the preview URL for review. The exercise does not require the AI Assistant or an AEM Assets integration. Publishing is optional and requires your team's approval and publishing access.

## More help on this topic

- [Getting started as an author](../index.md): Follow the path to your first storefront page.
- [Author and developer tasks](./author-and-developer-tasks.md): Decide which changes need code.
