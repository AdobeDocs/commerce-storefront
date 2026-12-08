---
title: Create a storefront
description: Learn how to create an Adobe Commerce storefront project, connect
  its repository and Commerce services, and prepare starter content for local
  development.
---

# Create a storefront

Create a new storefront project with its own GitHub repository, Commerce connection, and starter content in Document Authoring on DA.live. Connect these parts so the project is ready for local development.

If your team already has a configured storefront, [run it locally](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/run-locally/) instead of repeating project setup. Use this procedure only to create or complete a storefront environment.

Before creating the project, confirm your backend type and access to its required services using the [backend requirements table](#which-backend-do-you-have). If Commerce data or services are missing, return to the backend checklist before treating it as a repository problem.

[Prerequisites](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/before-you-start/) lists the accounts, permissions, and tools needed for project creation. For local tooling, content preview URLs, and verification, use [Run your storefront locally](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/run-locally/).

You can return later for optional steps such as Sidekick and Experience Workspace.

## Site Creator or this walkthrough

Use [Site Creator](https://da.live/app/adobe-commerce/storefront-tools/tools/site-creator/site-creator) in [DA.live](https://da.live/) when your organization allows it. Its new-site flow creates the repository, adds starter content, and fills most storefront configuration.

For more control over repository creation and configuration, follow the manual tasks below. That path still uses Site Creator to provision starter content for an existing repository. It is not a Site Creator-free setup.

### Which should you use?

Use Site Creator first when you want the fastest path and your organization allows it.

Follow the manual tasks when you need to see how the pieces connect or use your team's repository process. Typical cases include the following:

- You are new to the stack and want to see what each step does before you run it in a live project.
- Your organization limits who can create repositories or install GitHub Apps, so you follow an approved process step by step.
- You are fixing a store that is only partly configured, or you must run steps in a fixed order for automation.
- You already have a repository and you use Site Creator only to connect content. You may still run some tasks by hand, and the sections below explain what each part is for.

If your organization does not allow Site Creator at all, ask the project owner for an approved content-provisioning process before starting. The manual repository tasks do not provide an alternative content-provisioning tool.

## Big picture

This how-to uses Edge Delivery Services (EDS) to host the storefront, the Commerce boilerplate for code, and Document Authoring (DA.live) for page content. You create a new EDS storefront from the [Commerce boilerplate template](https://github.com/hlxsites/aem-boilerplate-commerce). After you connect your own backend, the same repo holds local preview, demo content, and a path to production.

Complete the repository, code connection, Commerce configuration, and content setup first. Then continue to local development. Authoring tools can wait; review access controls before sharing the site.

![Eight numbered steps: 1, create the site repository from the Commerce boilerplate. 2, add the
Code Sync app. 3, link the repository to Commerce data with the storefront configuration file. 4,
add or import content pages. 5, edit with Experience Workspace. 6, use Sidekick. 7, set up your
local development environment. 8, secure your storefront.](../images/bf3c0601f6eb-CreateStorefrontSteps.png)

Steps to create and configure your starter storefront. The numbered list below explains each step.

1. Create the site repository: Generate a storefront repository from the [boilerplate template](https://github.com/hlxsites/aem-boilerplate-commerce), or reuse your team's existing storefront repository.
2. Add the Code Sync app: Connect Edge Delivery Services to the repository so it can deliver the storefront code.
3. Link the repository to Commerce data: Save the approved connection values in shared site configuration or a local or feature-branch override, as appropriate for the project.
4. Add content: Use the team's existing content source or copy starter content with Site Creator's existing-code-repository option.
5. Experience Workspace: Edit content in context on the rendered page.
6. Sidekick: Preview, publish, and open source documents from the live site.
7. Set up a local environment: Clone the repo onto your computer. Run your storefront and confirm your data: Install dependencies, start the local server, and check that your own Commerce data appears.
8. Secure the storefront: Tighten access to content, the repository, and the site before production or a wide audience.

<InlineAlert slots="heading, text1" variant="info" />

### Document Authoring content source

This walkthrough uses Document Authoring on [DA.live](https://da.live/), the default for new EDS storefronts. For AEM Sites content (for example, Commerce drop-ins on an existing AEM as a Cloud Service site), content setup differs. See the [XCOM boilerplate](https://github.com/adobe-rnd/aem-boilerplate-xcom) and [Edge Delivery Services with AEM Sites](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/overview).

## Which backend do you have?

Confirm which platform handles cart, checkout, and accounts for your project. Using the included drop-ins requires an active Adobe Commerce as a Cloud Service or Adobe Commerce Optimizer license. See [Licensing requirements](https://experienceleague.adobe.com/en/tools/commerce-storefront/licensing/) if you are unsure.

| Your project's backend                                                                                                                                                                            | What to confirm before continuing                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Adobe Commerce as a Cloud Service](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/backends/#adobe-commerce-as-a-cloud-service)                                      | Confirm access to the intended environment. Adobe manages its platform packages; your team configures the storefront connection.                                                                                                                                              |
| [Adobe Commerce on Cloud or on-premises with Adobe Commerce Optimizer](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/backends/#commerce-platform-as-a-service-paas) | Complete [PaaS: required packages and services](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/backends/#paas-required-packages-and-services) on the existing Commerce deployment. Optimizer catalog services do not replace those requirements. |
| [Adobe Commerce Optimizer with a third-party platform](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/backends/#adobe-commerce-optimizer)                            | Confirm the catalog connection and who owns the project-specific cart, checkout, and account integration. Connecting the catalog does not complete that integration.                                                                                                          |

Use [Backend options](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/backends/) for the full requirements. If your team already selected and configured a backend, confirm that setup rather than choosing a different platform for this procedure.

The steps below apply to every backend unless a note says otherwise. Backend-specific detail starts at [Link your repository to Commerce data](#link-your-repository-to-commerce-data).

Use a known product to confirm catalog synchronization. For Adobe Commerce Optimizer, check [Data Sync](https://experienceleague.adobe.com/en/docs/commerce/optimizer/setup/data-sync). If the project uses Adobe Commerce Optimizer Connector, also review [Connector troubleshooting](https://experienceleague.adobe.com/en/docs/commerce/aco-optimizer-connector/troubleshooting/troubleshooting-scenarios). For Catalog Service or Live Search configurations, use [Data export validation](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/discovery/data-export-validation/).

If this Commerce project already has a working Edge Delivery storefront, reuse its repository and content source. Continue with [Run your storefront locally](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/run-locally/) rather than importing or recreating the project.

## Example site

To see what you can build from the same boilerplate, explore the CitiSignal demo storefront at [main--citisignal-one--adobedevxsc.aem.live](https://main--citisignal-one--adobedevxsc.aem.live/).

[![CitiSignal demo storefront homepage showing navigation, hero banner, and product categories.](../images/728caf1259e2-citisignal-demo.png)](https://main--citisignal-one--adobedevxsc.aem.live/us/en/)

<a id="manual-setup-without-site-creator"></a>

## Manual repository setup

Create the repository from the [Commerce boilerplate template](https://github.com/hlxsites/aem-boilerplate-commerce) and install the [AEM Code Sync app](https://github.com/apps/aem-code-sync) through your approved GitHub process. Then use Site Creator's **Use existing code repo (content only)** option in [Add content](#add-content).

If your team already has a configured storefront with working content, reuse it and continue with [Run your storefront locally](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/run-locally/).

## Step-by-step

Set up the repository and Code Sync first, then connect Commerce data, add Document Authoring content, and prepare for local development and security. Follow this order unless a note tells you to wait or skip. If a label or step is unfamiliar, use [Architecture](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/architecture/) or [Prerequisites](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/before-you-start/) for background.

### Create the site repository

This task requires a GitHub account with access to the organization or account where you want to create the new repository. All three backends use the same boilerplate template.

<Tab orientation="horizontal" slots="heading, content" repeat="2" />

### Personal GitHub account

> Create the repo under your personal account by choosing your username as the Owner. You'll install the Code Sync app on that repository in the next step.

### GitHub Enterprise (organization)

> Create the repo under your organization by choosing the organization as the Owner. Because installing the Code Sync app may require admin approval, confirm that you have permission to create repositories and install GitHub Apps in the organization.
>
> <InlineAlert slots="heading, text1" variant="info" />
>
> ### Trouble with organization access?
>
> If you have trouble with your organization access, you can create your repo from a personal account first, then migrate that repo to a [repoless](https://www.aem.live/docs/repoless) Edge Delivery Services site after you learn more about EDS and repoless.

![Create your storefront repo](../images/1136211ce3bd-create-repo.webp)

Create your storefront repo.

<InlineAlert slots="heading, text1" variant="info" />

### Sign in to GitHub first

Sign in to your GitHub account before you open the repository's **Use this template** control. If you are not signed in, that control does not appear.

1. Navigate to [aem-boilerplate-commerce](https://github.com/hlxsites/aem-boilerplate-commerce).

2. Select the **Use this template** button.

3. Select **Create a new repository** when GitHub shows that option. The repository creation form opens.

4. Complete the form with the following details:

   - Repository template: `hlxsites/aem-boilerplate-commerce` (default).
   - Include all branches: Do not include all branches (default).
   - Owner: Your organization or account (required).
   - Repository name: A unique name for your new repo (required). GitHub allows letters, numbers, hyphens, and underscores. For Commerce on Edge Delivery Services, use lowercase letters, numbers, and hyphens only so preview and live URLs match the usual `main--your-repo--your-org` pattern.
   - Description: A brief description of your repo (optional).
   - Public or Private: We recommend public (default).

5. Select the Create repository button and watch GitHub create your new storefront repo.

6. After a few seconds, you should be redirected to the home page of your new repo.

<InlineAlert slots="heading, text1" variant="info" />

### Managed backends

Adobe Commerce as a Cloud Service and Adobe Commerce Optimizer use the same repo creation steps above. The only difference is in the next step when you configure the storefront to point to your managed environment.

### Add the Code Sync app

Install the Code Sync app on your repository (it cannot be installed globally on a user or org). It redeploys your storefront site whenever you push or merge changes to the `main` branch. That behavior is the same for every backend in the table above.

![Add AEM Code Sync to your repository.](../images/00b9cbbdad75-code-sync.webp)

Add AEM Code Sync to your repository.

<InlineAlert slots="heading, text1" variant="info" />

### Slightly different UIs

A gray background on an organization or account indicates that at least one repository within it
has the Code Sync app installed. In such cases, you are redirected to the Code Sync configuration page for that org or account, where you choose which repositories have the app. There are no differences in the steps, but the UI differs slightly from the one shown in the diagram (Install versus Save buttons), which shows the Code Sync page when installing on a repository for the first time.

<Tab orientation="horizontal" slots="heading, content" repeat="2" />

### Personal GitHub account

> Select your username when choosing where to install. You will see your personal repositories in the selector.

### GitHub Enterprise (organization)

> Select your organization. You may need admin approval to install the Code Sync app on repositories. If your organization uses SAML SSO, you may need to authorize the app for SAML SSO access.

1. Navigate to the [AEM Code Sync app](https://github.com/apps/aem-code-sync).

2. Select the **Configure** button (top right). GitHub opens the page where you choose which repository receives the app.

3. Select the organization or account that owns the repo you just created.

4. In the form, choose **Only select repositories**.

5. Open the **Select repositories** selector and choose your repo from the list.

6. Select **Install** (or **Save**, as noted above) to install Code Sync on your repository.

7. You should see a success screen if the installation completed without errors. Your repo is now connected to the Edge Delivery Services code bus.

8. (*Optional*) If you return to the [account selection page](https://github.com/apps/aem-code-sync/installations/select_target), your repo's organization or account will now be gray with **Configure** added. Select your organization or account again to access the Code Sync configuration page, where you can see which repositories have Code Sync installed and add it to more repositories.

### Link your repository to Commerce data

Follow [Connect your storefront to Commerce](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#connect-your-storefront-to-commerce) to gather connection values, generate the configuration, and save it in the right source for your project. That task covers both shared site configuration and local or feature-branch overrides.

If Site Creator already configured the connection, review the existing settings rather than generating a replacement.

For Adobe Commerce as a Cloud Service that use Merchandising Services with CCDM, review the generated catalog headers and add the catalog view ID if it is missing. Use the [Merchandising Services configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#merchandising-services-with-ccdm-context) to replace any `Magento-*` catalog headers from a storefront services configuration.

After content is available and the preview is running, use [Confirm the loaded configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/#confirm-the-loaded-configuration) to check the settings the browser actually uses.

### Add content

With the repository connected, create and initialize its content in the Document Authoring environment, using the same steps for every backend.

<InlineAlert slots="heading, text1" variant="info" />

### Use an empty destination for starter content

Site Creator rejects a destination that already contains content. If your team has working Document Authoring content, reuse that content source and skip the starter-content copy.

1. Open the [Site Creator app](https://da.live/app/adobe-commerce/storefront-tools/tools/site-creator/site-creator) in DA.live.

2. Select **Use existing code repo (content only)**.

3. Copy the GitHub owner and site values into the input fields.

4. Select **Create site**.

5. Follow the prompts until Site Creator finishes copying starter content into your content folder.

6. If prerequisites were incomplete, you may need to preview or publish the content manually.

![Initialize your storefront content](../images/cf91a5408509-site-creator.png)

Initialize your storefront content

## Confirm project creation

Before continuing, confirm that:

- The storefront repository exists in the intended GitHub organization.
- Code Sync has access to that repository.
- The approved Commerce connection values are saved.
- The intended content source and its preview URL are available.

Keep the repository URL, content preview URL, and selected Commerce environment together for local setup. These milestones confirm that the project has been created, not that every shopping feature has passed testing.

<a id="set-up-local-environment"></a>

<a id="run-your-storefront-and-confirm-your-data"></a>

## What's next

Continue with [Run your storefront locally](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/run-locally/). It covers cloning or reusing the repository, installing dependencies, preparing drop-in assets, and starting the preview.

For a new or changed Commerce connection, then complete [Verify your storefront setup](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/verify-setup/) for the shopping features in your project's agreed scope.

## Optional authoring tools

These tools support content editing. They are not prerequisites for the local code preview.

### Use Experience Workspace for content editing

Experience Workspace lets authors edit content directly on the rendered page as well as in the document editor. Because it's off by default, you may need to update your storefront's code to enable it. Follow [Using Experience Workspace](https://experienceleague.adobe.com/en/tools/commerce-storefront/merchants/quick-start/experience-workspace/) for setup, then share that topic with your authors for day-to-day use.

<a id="optional-use-sidekick-for-content-editing"></a>

### Use Sidekick for content editing

Install the Sidekick browser extension from the Chrome Web Store, or follow the Edge installation steps in [Using AEM Sidekick](https://www.aem.live/docs/sidekick). Once installed, Sidekick detects your project's preview and live URLs automatically. If it doesn't recognize your project, add it manually from Sidekick's menu. For the access and setup you need first, see [Prerequisites](https://experienceleague.adobe.com/en/tools/commerce-storefront/get-started/before-you-start/#sidekick-browser-extension).

<a id="optional-secure-your-storefront"></a>

## Secure your storefront before sharing

Before sharing the site outside your team or preparing for production, configure access to content, the repository, and the site. Follow [Security and access](../launch-checklist.md#security-and-access) in the Launch checklist.

<InlineAlert slots="heading, text1, text2" variant="warning" />

### Your site is NOT protected by default.

To secure your content and site:

- **Content in DA**: Configure permissions at [https://da.live/docs/administration/permissions](https://da.live/docs/administration/permissions)
- **EDS site authentication**: Follow the guide at [https://www.aem.live/docs/authentication-setup-authoring](https://www.aem.live/docs/authentication-setup-authoring)

## More help on this topic

- [Storefront configuration](https://experienceleague.adobe.com/en/tools/commerce-storefront/setup/configuration/commerce-configuration/): Look up connection settings and configuration sources.
- [Drop-ins overview](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/introduction/) and [Extending drop-ins](https://experienceleague.adobe.com/en/tools/commerce-storefront/dropins/all/extending/): Understand and customize the included shopping features.
- [Launch checklist](../launch-checklist.md): Check security, performance, and other requirements before production.
