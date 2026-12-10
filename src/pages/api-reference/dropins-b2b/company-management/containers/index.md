---
title: Company Management Containers
description: Overview of containers available in the Company Management drop-in.
---

# Company Management Containers

The **Company Management** drop-in provides pre-built container components for integrating into your storefront.

## What are Containers?

Containers are pre-built UI components that combine functionality, state management, and presentation. They provide a complete solution for specific features and can be customized through props, slots, and CSS.

## Available Containers

| Container                                         | Description                                                                                                                 |
| ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| [AcceptInvitation](./accept-invitation.md)        | Processes company invitation acceptance from email links and displays the result to the user.                               |
| [CompanyCredit](./company-credit.md)              | Displays company credit information including credit limit, outstanding balance, and available credit for B2B customers.    |
| [CompanyHierarchy](./company-hierarchy.md)        | Displays and manages parent-child company relationships through an interactive tree view with drag-and-drop reorganization. |
| [CompanyProfile](./company-profile.md)            | Manages company profile information including legal name, VAT/Tax ID, contact details, and payment/shipping configurations. |
| [CompanyRegistration](./company-registration.md)  | Provides a company registration form for new B2B customers to create a company account.                                     |
| [CompanyStructure](./company-structure.md)        | Displays and manages the company organizational hierarchy with teams and user assignments.                                  |
| [CompanyUsers](./company-users.md)                | Manages company users including adding, editing, removing users, and controlling user status (Active/Inactive).             |
| [CustomerCompanyInfo](./customer-company-info.md) | Displays basic company information for the currently authenticated customer.                                                |
| [RolesAndPermissions](./roles-and-permissions.md) | Manages company roles and permission assignments for role-based access control.                                             |

<InlineAlert slots="heading, text1" variant="info" />

### Tip

Each container is designed to work independently but can be composed together to create comprehensive user experiences.
