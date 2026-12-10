---
title: Boilerplate overview
description: What the Commerce boilerplate is, how to run it locally, explore
  its structure, and keep it customized and current.
---

# Boilerplate overview

Building a Commerce storefront from scratch means wiring up hosting, drop-in components, and Commerce APIs yourself. The Commerce boilerplate gives you that foundation already built, so you clone one repository and start customizing right away.

## What is the Commerce boilerplate?

The Commerce boilerplate is Adobe's supported starter/reference codebase for storefronts on Edge Delivery Services (EDS). You clone it from GitHub, connect your Commerce backend, and customize blocks, scripts, and styles in that repository instead of tying together every Commerce integration yourself.

The boilerplate repository lives at [hlxsites/aem-boilerplate-commerce](https://github.com/hlxsites/aem-boilerplate-commerce). EDS hosts and publishes your site from that repo. The boilerplate also bundles Drop-in components for cart, checkout, product listings, and related Commerce flows so you theme and configure shipped UI rather than building those screens from scratch.

<InlineAlert slots="heading, text1" variant="info" />

### One supported boilerplate

[aem-boilerplate-commerce](https://github.com/hlxsites/aem-boilerplate-commerce) is the only Adobe-supported Commerce starter/reference storefront. Demo storefronts (for example Citisignal) are forks for events or showcases. They often lag behind this repository and are not a safe starting point for your own project.

## Exploring the code

The tree below shows the main folders plus important files at the repository root. The table links each folder to GitHub so you can open the matching source tree.

```text
aem-boilerplate-commerce/
├── blocks/                 # Commerce blocks and content blocks
├── scripts/
│   ├── aem.js               # core AEM/Edge Delivery runtime — do not edit
│   ├── scripts.js           # page load orchestration (eager, lazy, delayed)
│   ├── commerce.js          # Commerce loading, templates, storefront configuration
│   ├── consent-check.js     # placeholder consent gate; connect the merchant CMP before launch
│   ├── consented.js         # analytics SDK and collector, loaded after consent
│   ├── initializers/        # one initializer file per drop-in (endpoints, labels, and related settings)
│   └── __dropins__/         # generated drop-in assets from npm install — do not edit
├── styles/                 # global CSS, lazy-loaded CSS, and font-face declarations
├── fonts/                  # self-hosted font files
├── icons/                  # SVG icons used by blocks
├── tools/                  # the PDP metadata tool
├── cypress/                # end-to-end tests
├── build.mjs               # customizes the Commerce data drop-ins fetch (see Customizing blocks)
├── demo-config.json        # sample storefront configuration; copy to config.json for your project
└── package.json            # dependencies, scripts, and drop-in install hooks
```

| Directory                                                                           | Purpose                                                                                                                                                                                                                                                              |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [blocks/](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/blocks/)   | Contains Commerce blocks and content blocks, such as header, footer, and cards.                                                                                                                                                                                      |
| [scripts/](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/scripts/) | Contains the AEM/Edge Delivery runtime, drop-in initializers, and Commerce utilities. See [Files to keep unchanged](https://experienceleague.adobe.com/en/tools/commerce-storefront/blocks/customize-blocks/#files-to-keep-unchanged) before you edit anything here. |
| [styles/](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/styles/)   | Contains global styles, lazy-loaded styles, and font-face declarations.                                                                                                                                                                                              |
| [fonts/](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/fonts/)     | Contains the self-hosted font files the storefront ships by default.                                                                                                                                                                                                 |
| [icons/](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/icons/)     | Contains the SVG icons blocks use, such as cart and chevron icons.                                                                                                                                                                                                   |
| [models/](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/models/)   | Contains per-block authoring model definitions.                                                                                                                                                                                                                      |
| [tools/](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/tools/)     | Contains the product detail page (PDP) metadata tool.                                                                                                                                                                                                                |
| [cypress/](https://github.com/hlxsites/aem-boilerplate-commerce/tree/main/cypress/) | Contains the boilerplate's end-to-end test suite.                                                                                                                                                                                                                    |

The `demo-config.json` file is a sample, not a live configuration. See [Link your repository to Commerce data](../getting-started/create-storefront.md#link-your-repository-to-commerce-data) to generate your own `config.json`. For `build.mjs` and the rest of the customization layers, see [Where to customize](https://experienceleague.adobe.com/en/tools/commerce-storefront/blocks/customize-blocks/#where-to-customize) in Customizing blocks.

### Find your code

Use this table to find where a common task starts in your storefront repository:

| Task                                                               | Start in                                                                                                                                                                                         |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Change brand colors, typography, or spacing                        | `styles/styles.css`, which defines design tokens such as `--color-brand-500`                                                                                                                     |
| Change how a block looks or where its shopping features appear     | The block's folder in `blocks/`, such as `blocks/commerce-cart/`                                                                                                                                 |
| Change how a drop-in connects to Commerce or which labels it loads | The drop-in's initializer in `scripts/initializers/`, such as `cart.js`                                                                                                                          |
| Point the storefront to a different Commerce environment           | Your storefront configuration. See [Storefront configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/) before you change it. |

See [How blocks connect to drop-ins](https://experienceleague.adobe.com/en/tools/commerce-storefront/blocks/blocks-and-dropins/#how-blocks-connect-to-drop-ins) for an example of cart initialization and rendering.

To understand how documents become rendered shopping experiences at runtime, see [How a page loads](../architecture/how-a-page-loads.md) in [Architecture](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/architecture/).

## Running locally

If you still need to create the GitHub repository, connect Commerce, and initialize Document Author content, follow [Create a storefront](../getting-started/create-storefront.md) first.

Run the storefront locally so you can preview changes before you push them. If you already ran `git clone` while following [Create a storefront](../getting-started/create-storefront.md), start with the `npm install` step below.

1. Install the project dependencies.

   ```bash
   npm install
   ```

2. Start the local development server.

   ```bash
   npm start
   ```

3. Open `http://localhost:3000` in your browser.

Your storefront appears in the browser at `http://localhost:3000`.

<InlineAlert slots="heading, text1" variant="info" />

### Tip

If `npm install` fails, confirm that Node.js and npm are installed on your machine. If `npm start` fails, check whether another local server is already using port `3000`.

**Optional:** Install the `aem` command globally with `npm install -g @adobe/aem-cli` to run the CLI from any directory.

### Key runtime packages

After `npm install`, `package.json` resolves many dependencies. Use this table when you trace dependencies or debug install issues.

| Package                                                                                                              | Purpose                                                                                    |
| -------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| [@dropins/tools](https://www.npmjs.com/package/@dropins/tools)                                                       | Shared utilities for all drop-ins (GraphQL client, event bus, initializers, UI components) |
| [@adobe/adobe-client-data-layer](https://github.com/adobe/adobe-client-data-layer)                                   | Standardized data layer for event collection and analytics                                 |
| [@adobe/magento-storefront-event-collector](https://www.npmjs.com/package/@adobe/magento-storefront-event-collector) | Collects Commerce-specific user interaction events                                         |
| [@adobe/magento-storefront-events-sdk](https://www.npmjs.com/package/@adobe/magento-storefront-events-sdk)           | SDK for sending events to Adobe Commerce for Live Search and Product Recommendations       |

## Customizing your storefront

Styles, blocks, drop-ins, Commerce wiring, and third-party scripts each live in their own layer of the boilerplate. See [Customize blocks](https://experienceleague.adobe.com/en/tools/commerce-storefront/blocks/customize-blocks/) for which files and layers to change, which to leave alone, and when to isolate your changes in new files.

## Deploying your storefront

Edge Delivery Services creates preview and production URLs when you push changes:

- Preview: `https://<branch>--<repo>--<owner>.aem.page`
- Production: `https://<branch>--<repo>--<owner>.aem.live`

You do not run a separate deployment build command for Edge Delivery. The Edge Delivery pipeline handles page delivery and optimization after you push.

Push your production changes to the `main` branch. Caching and push invalidation only work as intended there, so other branches' `.live` URLs can serve stale content.

## Keeping your storefront current

Track boilerplate changes in the [Boilerplate changelog](https://github.com/hlxsites/aem-boilerplate-commerce/issues?q=label%3Achangelog+is%3Aclosed) and [Release notes](../../releases/index.md). For guidance on upgrading drop-in components, applying updates, and handling breaking changes, see the [Updates](./updates.md) page.

## Related resources

| Resource                                                  | Description                                                                   |
| --------------------------------------------------------- | ----------------------------------------------------------------------------- |
| [Drop-in components](../dropins/index.md)                 | API reference for each drop-in component.                                     |
| [Commerce blocks page](../../authors/authoring/blocks.md) | Business user page for using blocks.                                          |
| [Universal Editor (deprecated)](./universal-editor.md)    | Legacy UE instrumentation reference for existing Document Authoring projects. |
