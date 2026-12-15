# Release-note template

Replace every placeholder with verified release evidence. This is a structural
template, not a source of product facts. Append the new suite to the release
index without replacing older suites. The separate changelog uses ordinary
component headings and dated entries, never JSX filters or entry components.

```markdown
---
title: Release notes
description: Changes and compatibility for Adobe Commerce storefront releases.
---

# Release notes

## {{MONTH}} {{YEAR}} suite

{{INTRODUCTION}}

### Breaking changes

<InlineAlert slots="heading, text1" variant="warning" />

#### {{BREAKING_HEADING}}

{{BREAKING_TEXT}}

### Highlights

#### {{HIGHLIGHT_1_TITLE}}

{{HIGHLIGHT_1_TEXT}}

#### {{HIGHLIGHT_2_TITLE}}

{{HIGHLIGHT_2_TEXT}}

#### {{HIGHLIGHT_3_TITLE}}

{{HIGHLIGHT_3_TEXT}}

### Updated Adobe Commerce boilerplate

#### Infrastructure

{{INFRASTRUCTURE}}

#### Document authoring

{{DOCUMENT_AUTHORING}}

#### Fixes and improvements

{{FIXES}}

### Updated Drop-in SDK

{{SDK_CHANGES}}

### Component compatibility

| Component | Previous version | New version | Improvements |
| --- | --- | --- | --- |
| {{COMPONENT}} | {{PREVIOUS_VERSION}} | {{NEW_VERSION}} | {{IMPROVEMENTS}} |

### Known issues

{{KNOWN_ISSUES}}

## Changelog

### {{COMPONENT}}

#### {{DATE}}: {{ENTRY_TITLE}}

Components: {{COMPONENT}}

{{ENTRY_BODY}}
```