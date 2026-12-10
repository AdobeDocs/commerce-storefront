---
title: Boilerplate updates
description: Learn how to upgrade your existing Adobe Commerce Storefront to
  incorporate the latest features, security updates, and performance
  improvements.
---

# Boilerplate updates

Upgrade your Adobe Commerce Storefront to get the latest features, security updates, and performance improvements from the Commerce Boilerplate.

<InlineAlert slots="heading, text1, text2, text3" variant="info" />

### Two distinct update paths

You can keep your storefront current in two ways:

- **Updating drop-in npm packages** (`@dropins/*`, `@adobe/*`) — This is the primary update path for every Commerce boilerplate storefront. Drop-in packages follow semantic versioning: minor and patch releases stay non-breaking by contract. Run `npm outdated` to see available updates, or enable the `update-dropins.yml` GitHub Actions workflow included in the boilerplate to receive automatic weekly pull requests when newer stable versions are available.

- **Merging the upstream Commerce boilerplate into your repository** — This path is optional and advanced. Most teams start from a new GitHub repository generated from the Commerce boilerplate template, then clone that repository locally. You are under no obligation to pull upstream boilerplate changes into your project. Merging upstream can bring in new integration patterns or bug fixes, but expect manual conflict resolution and a careful review of your customizations. Reserve this path when a specific upstream improvement is worth the effort.

Suite releases are tagged snapshots that validate a specific combination of drop-in versions and boilerplate code. They work best as starting points for new implementations, not as recurring upgrade targets for existing storefronts.

## Overview

When you initially scaffold your Commerce storefront from the Commerce Boilerplate, you create a snapshot of the boilerplate at that point in time. As Adobe continues to improve the boilerplate with new features, bug fixes, and performance optimizations, your existing project won't automatically receive these updates.

This page shows you how to upgrade your storefront while preserving your customizations.

## Understanding the upgrade landscape

Upgrading is ongoing, not a one-time task. Regular, small updates are generally safer and easier to manage than infrequent, large upgrades.

### What gets updated

Most of your storefront's critical Commerce logic is now delivered through npm packages, making upgrades significantly easier and more reliable. Upgrades typically involve these main areas:

**Drop-in components:** npm packages containing the core Commerce functionality, including the following:

- `@dropins/storefront-account`
- `@dropins/storefront-auth`
- `@dropins/storefront-cart`
- `@dropins/storefront-checkout`
- `@dropins/storefront-order`
- `@dropins/storefront-payment-services`
- `@dropins/storefront-pdp`
- `@dropins/storefront-personalization`
- `@dropins/storefront-product-discovery`
- `@dropins/storefront-recommendations`
- `@dropins/storefront-wishlist`
- `@dropins/tools`

If your project serves business buyers, install and upgrade these business-to-business (B2B) packages too:

- `@dropins/storefront-company-management`
- `@dropins/storefront-company-switcher`
- `@dropins/storefront-purchase-order`
- `@dropins/storefront-quote-management`
- `@dropins/storefront-quick-order`
- `@dropins/storefront-requisition-list`

The `*` in `npm list @dropins/storefront-*` and `npm update @dropins/storefront-*` is a wildcard: npm matches every installed package whose name starts with `@dropins/storefront-`, including these B2B packages when they are in your project. For what each drop-in does and how to connect it in your storefront, see [B2B Drop-Ins](../../api-reference/dropins-b2b/index.md).

On Adobe Commerce as a Cloud Service or Adobe Commerce Optimizer, Adobe manages Storefront Compatibility packages on Commerce for you, so upgrades on this page are mainly npm packages and boilerplate changes—not a separate compatibility install checklist.

<InlineAlert slots="heading, text1" variant="info" />

### Commerce on Cloud or on-premises

Coordinate Commerce compatibility package upgrades with npm and boilerplate changes on this page. For B2B drop-ins, see [Storefront Compatibility B2B Package](../configuration/compatibility-package/b2b.md) and [Manual installation](../configuration/compatibility-package/install.md#install-the-b2b-package).

**Boilerplate integration layer:** storefront-level files that integrate drop-ins

| File                     | Purpose                                                       | Update Frequency | Typical Changes                                                                                                                          |
| ------------------------ | ------------------------------------------------------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `blocks/*`               | Block integration folders                                     | Frequent         | Drop-in integration JS and CSS. Rare updates to non-drop-in block examples (cards, accordion, and so on) sourced from other boilerplates |
| `scripts/aem.js`         | Core AEM functionality                                        | Very Rare        | Core platform improvements                                                                                                               |
| `scripts/commerce.js`    | Commerce-specific integration and utilities                   | Rare             | Integration improvements, new utility functions                                                                                          |
| `scripts/initializers/*` | Drop-in initialization scripts                                | Moderate         | New drop-in integrations, configuration updates                                                                                          |
| `scripts/scripts.js`     | Page loading, block decoration, and global site functionality | Very Rare        | Performance optimizations, new global features                                                                                           |

### Why upgrades are now easier

The Commerce Boilerplate team moved most of the complex Commerce logic into npm-distributed drop-in packages, providing key advantages:

- **Most logic is packaged**: Core Commerce functionality, business rules, and complex state management are delivered through npm packages
- **Simplified storefront code**: Your project primarily contains integration code, styling, and configuration
- **Standard npm upgrades**: Most updates can be applied using standard `npm install` commands
- **Reduced conflicts**: Fewer files in your project means fewer merge conflicts when updating
- **Consistent behavior**: All storefronts benefit from the same tested, optimized Commerce logic

## Consent-gating migration

When adopting the consent-gating update, review the storefront integration code as well as npm packages. The Commerce Events SDK and collector load only after consent. The Adobe Client Data Layer (ACDL) runs and the storefront records product and purchase history locally even before consent.

Recommendation requests may still run before consent. They may include the current product SKU or explicitly authored `currentsku` and `currentprice` values, but exclude stored viewing or purchase history, cart SKUs, and shopper-derived pricing.

Move customized consent-dependent logic from `delayed.js` to `scripts/consented.js`. Keep the delayed entry point loading `scripts/consent-check.js` instead of importing trackers without a consent check. Connect the merchant's consent management platform (CMP) before launch. The placeholder accepts `consent=accept`, `consent=true`, `consent=1`, or `consent=yes` on any hostname, regardless of capitalization. Use these values only for testing, not as production consent.

The boilerplate does not save consent preferences or fully handle revocation (withdrawing consent). Recommendation history is recorded locally before consent but excluded from recommendation requests until consent is granted. After consent, requests may use stored history. Without consent, analytics collection is off and behavior-based recommendations may be less personalized, although recommendation requests remain available.

See [Consent and CMP integration](../production/consent.md#migrate-customized-delayed-scripts) for the consent event and migration steps. Test the CMP integration in staging and brief support and launch teams about the behavior change. Deploy the code and documentation together.

## Upgrade strategies

### npm package updates

<InlineAlert slots="heading, text1" variant="info" />

### Recommended for most cases

Most Commerce logic lives in npm packages, so this approach handles upgrades with minimal risk.

1. Update drop-in components

   Most of your Commerce functionality improvements come through these package updates:

   Check your current versions:

   ```bash
   npm list @dropins/storefront-*
   ```

   Update individual components:

   ```bash
   npm install @dropins/storefront-cart@latest
   npm install @dropins/storefront-checkout@latest
   # Repeat for other components as needed
   ```

   Or update all drop-in components at once:

   ```bash
   npm update @dropins/storefront-*
   ```

2. Test your storefront

   Since most logic changes are packaged, testing focuses on integration points:

   Start your local development environment:

   ```bash
   npm start
   ```

Test all Commerce functionality:

- Product detail pages
- Shopping cart operations
- Checkout flow
- User account features
- Search and navigation
- B2B flows you ship (for example, company profiles and roles, negotiable quotes, purchase orders, requisition lists, quick order, or company switching), when those packages are in your project

Review the release notes for any integration changes that may affect your implementation.

<InlineAlert slots="heading, text1, text2, text3" variant="warning" />

### For Major Version Updates

When upgrading drop-in packages across major versions (for example, from 1.x to 2.x), perform more thorough testing as these updates may include breaking changes. Pay particular attention to:

- Any custom integrations you've built around the drop-in components
- API interfaces you're using
- Configuration settings that may have changed
- Custom styling or event handlers you've added

Test edge cases and error scenarios in addition to the standard user flows.

To help automate this testing process, consider implementing end-to-end testing in your project using tools like Cypress. These tools can simulate real user interactions across your Commerce flows, automatically catching regressions that manual testing might miss. Focus your automated tests on critical user journeys like product browsing, cart management, and checkout completion.

### Selective boilerplate updates

When you need integration layer improvements or new features that require changes to your storefront's integration code, use selective updates to merge changes from the upstream boilerplate repository.

1. **Set up upstream remote**

   Add the boilerplate repository as an upstream remote:

   ```bash
   git remote add upstream https://github.com/hlxsites/aem-boilerplate-commerce.git
   git fetch upstream
   ```

2. **Review available updates**

   Compare your current branch with the latest boilerplate to understand what changes are available.

   For detailed instructions on reviewing upstream changes, see [GitHub page on syncing a fork](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/syncing-a-fork) and [comparing commits](https://docs.github.com/en/pull-requests/committing-changes-to-your-project/viewing-and-comparing-commits/comparing-commits).

   A storefront repo created from the Commerce boilerplate template is not a GitHub fork of the boilerplate, but you can still add an `upstream` remote and merge or cherry-pick using the same Git operations.

   Focus your review on key files like `scripts/commerce.js` and the `scripts/initializers/` directory where most Commerce-specific updates occur.

   When applying a consent-gating update, also review custom tracking logic in `scripts/delayed.js`. Move consent-dependent scripts to `scripts/consented.js`, keep the consent check in place, and test the merchant's CMP integration. See [Consent-gating migration](#consent-gating-migration) for the required behavior and migration steps.

3. **Identify changes to include**

   Focus on these integration layer improvements:

   **Commerce Integration Layer (`scripts/commerce.js`)**

   - Enhanced drop-in initialization patterns
   - New configuration utilities
   - Performance optimizations
   - Bug fixes in integration logic

   **Initializers (`scripts/initializers/`)**

   - Updated drop-in initialization patterns
   - New feature integrations
   - Improved error handling

   **Block Integration Updates (`blocks/` directory)**

   - Enhanced drop-in integration patterns
   - Accessibility improvements
   - Bug fixes in block-level integration

   ### Tip

   Each Commerce block now includes a README file that describes the block's purpose and functionality. These README files are particularly helpful when diffing changes, as they provide a summary of what has changed in the block before you examine the code.

   If you use B2B Commerce blocks and patterns from the Commerce Boilerplate, compare your branch with the upstream repository's `b2b` branch as well as `main`. The `b2b` branch holds B2B-oriented block and integration updates. Adopt the same selective merge or cherry-pick approach so you do not overwrite your customizations.

4. **Apply selected changes**

   Create a branch for your upgrade work to isolate changes and test before merging to main. Use a descriptive name indicating the upgrade with a timeframe or version (for example, `upgrade-august-2025` or `upgrade-cart-v2.1.0`).

   Once you're on your upgrade branch, you have several options for applying changes from the upstream boilerplate:

   - **Selectively merge** individual files or directories that have updates you want to incorporate. This approach works well when you want to adopt specific improvements without bringing in changes that might conflict with your customizations.
   - **Cherry-pick** specific commits from the upstream repository if you want to apply only particular features or fixes. This gives you granular control over what changes to include and helps avoid introducing unwanted modifications.

   For each change you apply, commit it with a clear message describing what upstream improvement you're incorporating. This creates a clean history that makes it easy to understand what was updated and why, which will be valuable for future upgrades and troubleshooting.

5. **Resolve integration points and test**

   - Resolve any conflicts in integration code, preserving your customizations
   - Test thoroughly in your development environment
   - Run your test suite if available
   - Deploy to a staging environment for comprehensive testing

## Special considerations for early-adopter projects

If you scaffolded your project before mid-2025, you may have encountered a major architectural change: Commerce logic moved from `scripts.js` to `scripts/commerce.js`. This shift affects your update scope but uses the same methods above.

### Understanding the architectural change

The major refactoring (PR #567) reorganized the boilerplate architecture with two significant improvements:

1. Separation of AEM and Commerce logic:
   - `scripts/scripts.js` - Core AEM functionality, aligned with the upstream AEM Boilerplate
   - `scripts/commerce.js` - Commerce-specific integration and utility logic

2. Core Commerce logic migration to npm packages:

   - Complex Commerce functionality moved to `@dropins/tools` and other drop-in packages
   - Functions previously embedded in your integration code are now abstracted to reusable, versioned, and upgradable libraries
   - The Commerce Boilerplate is now focused on pure integration code that you own

**Before the refactoring:** In early versions of the Commerce Boilerplate, all logic lived in `scripts/scripts.js` where Commerce business logic was mixed with integration code. Core Commerce functions were embedded directly in your project files, making it difficult to upgrade Commerce functionality without encountering code conflicts during merges.

**After the refactoring:** The architecture now separates concerns more effectively. Core Commerce logic lives in npm packages that are easily upgradable, while the boilerplate contains minimal integration code that results in fewer merge conflicts. This creates clear boundaries between platform logic and your customizations, allowing future updates to focus on integration patterns rather than business logic.

This architectural shift means that complex Commerce operations, utility functions, and business rules that you may have seen in your early boilerplate files are now delivered through npm packages, making them upgradable without touching your project code.

### Adapting your update approach

If you have an early-adopter project, your updates will need a broader scope to account for architectural changes.

When reviewing updates, pay attention to the main scripts file (`scripts/scripts.js`) and
the Commerce integration layer (`scripts/commerce.js`). Both have changed significantly. Be sure to preserve your custom business logic while adopting the improved structural foundation
that the upstream changes provide.

The migration process requires more careful consideration than typical updates since you're not just incorporating new features, but potentially restructuring how your existing customizations integrate with the boilerplate's core functionality.

During Step 4 (apply selective changes), you may need to migrate your customizations:

**Custom functions in the "old" `scripts/scripts.js`**

- Commerce-related customizations should move to `scripts/commerce.js`
- General AEM functionality should remain in `scripts/scripts.js`
- Many custom functions may now be available as utilities in `@dropins/tools`

**Block import updates**

- Update imports from `../../scripts/scripts.js` to `../../scripts/commerce.js` for Commerce utilities
- Verify that custom utilities are still available or replace with package utilities

**Integration pattern updates**

- Review if custom functions can be replaced with utilities from `@dropins/tools` package
- Update integrations to use new patterns for Commerce-specific functionality

During Step 5 (testing), pay special attention to:

- Custom blocks that import Commerce utilities
- Third-party integrations that depend on Commerce functions
- Custom analytics implementations that hook into Commerce events
- Any custom business logic that was mixed with platform code

### Benefits of architectural alignment

While early-adopter projects require more comprehensive selective updates, aligning with the new architecture provides significant long-term benefits:

- **Future updates simplified**: Once aligned, future updates will be much easier due to reduced code surface area
- **Better separation of concerns**: Clear boundaries between platform logic and your customizations
- **Reduced merge conflicts**: Commerce functionality updates through npm packages instead of file merges
- **Access to latest features**: Full compatibility with new drop-in components and features
- **Enhanced PDP flexibility**: Container-based PDP architecture provides unprecedented customization control

## Product details page architectural evolution

### Previous architecture (slot-based customization)

Older `@dropins/storefront-pdp` releases used the monolithic `ProductDetails` container (deprecated) with predefined slots. That pattern is deprecated and not a part of the Commerce boilerplate. It should not be used for new work. In that legacy model, teams could only:

- Create custom slot implementations for different sections of the page
- Work within the constraints of a single-container structure
- Rearrange or replace PDP sections with limited flexibility
- Rely on complex styling workarounds to reach custom layouts

### New architecture (container-based composition)

The latest version breaks down the PDP into independent containers you can compose, style, and replace:

- **ProductHeader** - Product title, SKU, and basic information
- **ProductPrice** - Pricing display and special price handling
- **ProductGallery** - Image carousel with flexible configuration
- **ProductOptions** - Product variants and configuration
- **ProductQuantity** - Quantity selector
- **ProductDescription** - Product descriptions and content
- **ProductAttributes** - Product specifications and metadata

For detailed information about the container-based architecture and implementation patterns, see the [Product Details Drop-in Documentation](../../api-reference/dropins/product-details/index.md). You can also reference the current product-details block implementation in the Commerce Boilerplate for practical examples of the container-based approach.

### Migration benefits for PDP blocks

- **Complete layout control**: Arrange containers in any order within your block structure
- **Individual container replacement**: Replace entire sections (like gallery or pricing) with custom implementations
- **Simplified styling**: Style containers independently without complex CSS overrides
- **Enhanced functionality**: Each container can be configured independently with specific features
- **Eliminated slot workarounds**: UI customizations that required appending, prepending, or replacing slot content can now be handled directly in the layout structure or by completely replacing containers
- **Direct data access**: Product data previously available through slot context is now accessible via the event bus (`pdp/data` and `pdp/values`)
- **Future-proof architecture**: New PDP features delivered as new containers rather than slot modifications

### PDP block migration process

When updating your PDP block from slot-based to container-based:

1. Update dependencies

   ```javascript
   import { render as pdpRendered } from '@dropins/storefront-pdp/render.js';

   // Before: Single container with slots
   import { ProductDetails } from '@dropins/storefront-pdp/containers/ProductDetails.js'; // (deprecated)

   // After: multiple independent containers
   import ProductHeader from '@dropins/storefront-pdp/containers/ProductHeader.js';
   import ProductPrice from '@dropins/storefront-pdp/containers/ProductPrice.js';
   import ProductGallery from '@dropins/storefront-pdp/containers/ProductGallery.js';
   // ... other containers
   ```

2. Replace slot implementations

   You can often remove custom slot implementations entirely. The new containers provide better configuration.

3. Update block structure

   Replace the single container render with multiple container renders:

   ```javascript
   // Before: Single render with slot configuration
   await pdpRendered.render(
     ProductDetails, // (deprecated)
     {
       slots: {
         /* custom slot implementations */
       },
     },
   )($pdpRoot);

   // After: multiple container renders to layout regions
   await pdpRendered.render(ProductHeader, {})($header);
   await pdpRendered.render(ProductPrice, {})($price);
   await pdpRendered.render(ProductGallery, { controls: 'thumbnailsColumn' })($gallery);
   // ... other containers
   ```

4. Layout restructuring

   Create HTML structure that positions containers where you need them:

   ```html
   <div class="product-details__wrapper">
   <div class="product-details__header"></div>
   <div class="product-details__price"></div>
   <div class="product-details__gallery"></div>
   <!-- Full control over container placement -->
   </div>
   ```

5. Styling migration

   - Remove complex CSS overrides targeting internal slot structures
   - Style containers directly with cleaner, more maintainable CSS
   - Review any potential class name changes between architectures
   - Handle breakpoints and responsive layout at the block level, as this is now the block's responsibility

## Tracking updates

### Monitor boilerplate changes

Stay informed about boilerplate updates:

- **GitHub watch**: Watch the [Commerce Boilerplate repository](https://github.com/hlxsites/aem-boilerplate-commerce) for releases and important changes
- **Changelog tracking**: Follow issues tagged with the changelog label
- **Release notes**: Review drop-in component release notes at the [Release Information](../../releases/index.md) page

### Version management best practices

**Document your customizations**

- Document all customizations
- Write clear commit messages
- Tag storefront releases

**Establish update cadence**

- Review updates monthly or quarterly
- Schedule major upgrades for low-traffic periods
- Test in staging

## Troubleshooting common issues

### Post-install scripts failures

If post-install fails:

- Check Node.js and npm version compatibility
- Clear the npm cache: `npm cache clean --force`
- Remove and reinstall: `rm -rf node_modules package-lock.json && npm install`
- Check file permissions

### Merge conflicts

When merging updates:

- **Understand the context**: Review both versions
- **Preserve functionality**: Keep your customizations working
- **Test thoroughly**: Conflicts signal significant changes
- **Be selective**: Only merge valuable updates; avoid bringing in features you won't use

### Breaking changes

When drop-in updates introduce breaking changes:

- **Review migration pages in release notes**: Check package release notes for migration instructions
- **Update integrations**: Modify custom code that depends on changed APIs
- **Test edge cases**: Breaking changes often affect less common use cases
- **Plan rollback**: Have a rollback plan ready before applying breaking changes

## Best practices

### Development workflow

**Branch strategy**

- Create upgrade branches with descriptive names (for example, `upgrade-cart-v2.1.0`)
- Merge upgrades through pull requests with thorough reviews

**Testing approach**

- Cover custom functionality with tests
- Automate testing where possible
- Test across devices and browsers
- Use real product data

**Deployment process**

- Use staging environments that mirror production
- Deploy during low-traffic periods
- Monitor key metrics post-deployment
- Have rollback procedures ready

### Long-term maintenance

**Stay current**

- Update regularly, don't let them pile up
- Apply security patches promptly
- Plan major upgrades ahead well in advance

**Customize thoughtfully**

- Minimize modifications to core boilerplate files
- Use configuration and theming approaches when possible
- Document the business justification for customizations

## Resources

- [Storefront Developer How-to](../getting-started/create-storefront.md): Comprehensive storefront setup page
- [Architecture](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/architecture/): Understanding the technical foundation
- [Drop-in Components Documentation](../dropins/index.md): Detailed component reference pages
- [B2B Drop-Ins](../../api-reference/dropins-b2b/index.md): B2B packages, containers, and initialization
- [AEM Edge Delivery Services](https://www.aem.live/docs/): Core platform documentation
- [Commerce Boilerplate Repository](https://github.com/hlxsites/aem-boilerplate-commerce): Source code and latest updates
- [Release Notes](../../releases/index.md): Track major changes and updates
- [Boilerplate Releases](https://github.com/hlxsites/aem-boilerplate-commerce/releases): GitHub releases and version history
