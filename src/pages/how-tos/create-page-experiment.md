---
title: Create a page experiment
description: Create a variant storefront page, connect it to the original page
  with experiment metadata, and check both versions in preview.
---

# Create a page experiment

Create an alternate version of a storefront page so your team can compare it with the original in an A/B experiment.

## Before you begin

- Choose the original page and one change to test.
- Ask your developer to confirm that the Experimentation plugin is configured for your storefront, including preview controls, measurement, and any consent requirements.
- Agree with your team on the experiment name, success measure, and launch process.

<InlineAlert slots="heading, text1" variant="info" />

### Note

This procedure prepares and previews page variants. It does not configure the plugin, define your measurement strategy, or launch an experiment automatically. Your team's implementation controls those details.

## Create and connect the variant

1. Duplicate the original page in Document Authoring and give the copy a distinct path, such as `/campaigns/hero-variant`.

2. Make the content change you want to test on the copied page.

3. Preview the variant and confirm that it works on its own.

4. Open the original page and add the experiment properties to its existing metadata table.

   | metadata            |                         |
   | ------------------- | ----------------------- |
   | Experiment          | hero-test               |
   | Experiment Variants | /campaigns/hero-variant |

   Replace `hero-test` with your agreed experiment name and `/campaigns/hero-variant` with your variant's path. Merge the first-row cells in the document. For multiple variants, use the comma-separated paths required by your plugin configuration.

   ![A metadata table containing an experiment name and paths to variant pages.](./images/2f657a19b436-MetadataExperiment.png)

   Experiment properties in a page's metadata table.

5. Preview the original page using AEM Sidekick and use your site's experimentation preview controls to compare the original and variant.

## Check the result

Confirm that each version shows its intended content and that shopping controls still work. If you cannot select variants in preview, ask your developer to check the preview integration before continuing.

Follow your team's launch and measurement process before publishing an active experiment. For plugin configuration, see [AEM Experimentation plugin documentation](https://github.com/adobe/aem-experimentation). To change labels in a variant, follow [Test alternate storefront labels](./test-alternate-storefront-labels.md).
