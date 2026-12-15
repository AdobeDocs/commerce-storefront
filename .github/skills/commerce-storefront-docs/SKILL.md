---
name: commerce-storefront-docs
description: >-
  Apply Commerce terminology, component documentation, shopper journeys,
  developer procedures, and navigation conventions to devsite Markdown pages.
---

# Commerce storefront conventions

Apply with [writing](../writing/SKILL.md), [markup](../markup/SKILL.md), and
[verification](../verify-storefront-docs/SKILL.md).

- Use "storefront" for the reader's project and in author-facing content;
  "shopper" for the person browsing or buying; and "drop-in component" for the
  modular Commerce UI. A Commerce block integrates a drop-in; the two are not
  synonyms. Use cart, checkout, catalog, and mini cart consistently.
- Use "Adobe Commerce boilerplate," not "AEM Commerce boilerplate," when naming
  the template itself. Developers scaffold their own storefront from the
  template; they do not fork it or edit Adobe's original repository.
- Standard drop-ins may already be installed and connected by the storefront
  template. Verify the current packages, blocks, initializers, backend support,
  and license before prescribing installation or claiming a default behavior.
  Teach customization beyond verified defaults.
- Keep Adobe Commerce as a Cloud Service, Adobe Commerce Optimizer, and Adobe
  Commerce on Cloud distinct. Verify licensing and backend compatibility rather
  than inferring them from a product name or a diagram.
- Start conceptual topics with the outcome, then explain behavior and
  prerequisites. Start task topics with the result, prerequisites, ordered
  actions, verification, and next steps. Component references explain purpose,
  options and defaults, customization points, and a verified example.
- In shopper-facing topics, connect the shopper goal, runtime behavior, and
  merchant configuration. Explain which file, repository, or layer an action
  affects. Do not mix things that must not be edited into a customization table.
- Place a diagram after its section introduction, before detailed subsections.
  Verify labels, directions, packages, licensing, and captions against the same
  source as the prose. Avoid repeated explanations and unsupported arrows.
- Register new pages in `src/pages/config.md`, using the nearest established
  category. For a new drop-in category, preserve the source order when applicable:
  overview, quick start, how-tos, initialization, styles, containers, functions,
  slots, events, dictionary. Do not copy `astro.sidebar.mjs`.
- If a page is generated, identify its actual generator before editing. Update
  the producer when authorized or report that a direct edit may be overwritten;
  do not assume the old repository's generators exist in this repository.