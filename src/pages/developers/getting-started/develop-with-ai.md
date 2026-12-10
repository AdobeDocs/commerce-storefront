---
title: Make a change with AI
description: Learn how to plan, review, and verify a small Adobe Commerce
  storefront styling change with an AI coding agent and your running local
  preview.
---

# Make a change with AI

Use your AI coding agent to give a content link a darker hover color in your local storefront. You'll ask for a plan first, then review the edit and verify the result in your local browser preview.

Before you begin:

- Keep your local storefront preview running. For setup instructions, see [Run your storefront locally](./run-locally.md).
- Use an AI coding agent with the [AI tools installed and verified](./ai.md#verify-your-development-tools).
- Choose a content link styled by `--color-brand-500` in `styles/styles.css`. This example starts with the token set to `#0057b8`. [Make your first change](./first-change.md) explains how to find and change that token.

A design token is a named value that styles share. For this exercise, `--color-brand-500` sets the link's normal color, while `--color-brand-600` sets its hover color. Before making the edit, your agent checks these relationships in your project.

Because this hover token is shared, changing it can also affect hover and keyboard-focus colors on some content buttons. The agent's plan should cover those button states as well as the link's color.

The prompts below pair the blue normal color, `#0057b8`, with a darker hover color, `#004494`. If your project uses another normal color, update the prompts to match it and ask for a suitable hover color. To make the result visible, choose a different approved test value if the hover token already uses the proposed color.

## Record the starting state

Record the current changes so you can distinguish the agent's edit from your earlier work. In a second terminal in your storefront directory, run:

```bash
git status --short
git diff HEAD -- styles/styles.css
npx stylelint styles/styles.css
```

Keep the output and record the current values of `--color-brand-500` and `--color-brand-600`. You'll use these records to confirm that the agent leaves the normal color unchanged and to restore the original hover color if needed.

If Stylelint reports an error, resolve it before continuing so you have a passing result to compare against.

## Ask for a plan

Start by asking the agent to inspect the project without editing it so you can review which styles would change before approving any edits.

1. Open your storefront project in the editor or agent you configured.

2. Send this planning request.

   ```text
   Read and follow this project's installed instructions and skills.
   The normal link color uses --color-brand-500: #0057b8 in styles/styles.css.
   Plan a matching hover color for ordinary content links.

   Inspect the existing --color-brand-600 definition and the CSS rules that
   use it. Use the dropins server's search_docs tool for relevant guidance.
   Propose #004494 for the hover color and explain what else would change.

   Report the actual local file and line references, the documentation tool
   used, and the files you intend to edit.

   Keep the change limited to the existing token in styles/styles.css.
   Do not add selectors, change packages or Commerce configuration, or
   overwrite unrelated work. Do not edit files until I approve the plan.
   Report any missing tools or evidence rather than guessing.
   ```

3. Check the proposed file, token, and affected styles.

   Check that the plan identifies the token's definition and the styles that use it, including any button hover and keyboard-focus styles. Use those references to review the wider effects, while keeping shopping-component installation and backend changes out of scope.

For an unmodified template, the plan should identify the existing `--color-brand-600` value of `#383838` in `styles/styles.css` and propose `#004494` as its replacement. It should explain that normal links keep `--color-brand-500`, while hovered links and applicable button states use `--color-brand-600`.

Use the plan's local file references to check these conclusions, since your project may differ from the template.

If the agent invents a file or cannot show where the color is used, stop and resolve the issue before approving an edit.

The local `search_docs` lookup does not require Adobe I/O sign-in. If the agent instead attempts an authenticated remote search, check [remote documentation search setup](./ai.md#enable-remote-documentation-search-optional). Do not accept a web-search result or an invented citation as evidence that a configured tool worked.

## Approve the change

Let the agent make the edit only after the plan matches the task.

1. Ask the agent to apply the approved token change.

   ```text
   Apply the approved --color-brand-600 change in styles/styles.css.
   Keep other declarations and existing work unchanged.
   Run npx stylelint styles/styles.css from the project root.
   Report the exact command, its actual result, and anything you could not
   verify. Do not install packages, commit, or publish.
   ```

2. Review the actual change in your editor's source-control view.

   Compare the changed lines with the output you saved before the agent ran. The new edit should change the hover token to `#004494`, leaving the rest of the stylesheet and the normal link color unchanged.

3. Confirm the stylesheet check yourself.

   From a terminal in the storefront directory, run:

   ```bash
   npx stylelint styles/styles.css
   ```

   Compare the result with the starting check you recorded. If the new edit causes an error, fix that error and rerun the check without rewriting unrelated styles. Use the command's actual result to decide whether the check passes, rather than relying on the agent's summary.

## Verify in the browser

The stylesheet check looks for rule and formatting errors, but it cannot tell you whether the color appears in the intended place. To check the visible result, open the content page containing the link you chose for this exercise.

1. Check the link without hovering.

   It should still use the original normal color: `#0057b8`, or the color you recorded if you adapted the example.

2. Hover the link.

   To confirm the darker blue, `#004494`, inspect the link with its hover state active in the browser's developer tools. Its computed color should be equivalent to `rgb(0, 68, 148)`, or your chosen test value if you adapted the example.

3. Move through the page with the **Tab** key.

   Keep the pointer away from the link while checking keyboard focus. Focus should remain visible, and you should still be able to activate links. Keyboard focus does not by itself activate a link's `:hover` rule.

4. Check the content buttons identified in the agent's plan.

   Check both hover and keyboard-focus styles, including any `:focus-visible` rules that use the changed token. Confirm that the color changes match the effects in the approved plan and that keyboard focus remains visible.

5. Review the color against the page background.

   Keep links distinguishable from surrounding text and follow your team's accessibility checks before adopting a color for production.

You have completed the task when the browser shows the intended normal and hover colors, the changes stay within the approved scope, and the stylesheet check passes. Once those checks pass, keep the change local or submit it through your team's review process, rather than letting the agent publish it automatically.

To undo only this exercise, restore the original `--color-brand-600` value you recorded. Leave `--color-brand-500` and any earlier work unchanged.

## Use the same loop for your next task

Give your next task a concrete outcome and clear limits. Use that scope to guide each stage: inspect the implementation, review a plan, approve the edit, and check the result. Even if the agent reports a passing check, review the code and test its behavior yourself.

For a larger shopping-feature change, use [Developer how-tos](../../how-tos/index.md#how-tos-for-developers) to choose a supported task. Have the agent verify the relevant APIs against source rather than copying an unrelated example.

<InlineAlert slots="heading, text1" variant="warning" />

### Caution

Only give your agent the access your task needs. Do not paste private credentials, production
customer data, or secrets into prompts or storefront files. Review proposed commands before
allowing actions that change shared services.

## More help on this topic

- [Boilerplate skills](https://experienceleague.adobe.com/en/tools/commerce-storefront/ai/boilerplate-skills/) describes the project workflows available to your agent.
- [AI tools for drop-ins](https://experienceleague.adobe.com/en/tools/commerce-storefront/ai/dropins-ai-tools/) connects the agent to drop-in source information.
- [Default storefront stylesheet](https://github.com/hlxsites/aem-boilerplate-commerce/blob/main/styles/styles.css)
  shows the shared tokens and link and button rules.
