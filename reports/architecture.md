# Software Architecture

## 1. Architecture Summary

A small browser-only modular monolith is appropriate: a static HTML page, ES-module JavaScript, CSS, and an in-memory synthetic accommodation catalogue. It avoids a backend, framework, and database because the approved requirements contain no server, persistence, integration, or multi-user needs.

## 2. Requirements Approval

The requirements document is the approved input for this stage. The architecture addresses FR-1 through FR-12, BR-1 through BR-5, NFR-1 through NFR-6, and AC-1 through AC-7.

## 3. Architecture Style

**Selected: Browser-only layered modular monolith**

Layers:
- Presentation: HTML and CSS
- UI: filter-panel and results-list renderers
- State/controller: current filter selections and coordination
- Domain: pure accommodation-filter rules
- Data: immutable synthetic sample catalogue

### Why this style
- Matches the browser-only and no-network constraints.
- Keeps filtering independent from rendering and state.
- Provides a clear unit-test boundary.
- Is simpler than a framework or client-server architecture.

### Rejected alternatives
- Backend/client-server architecture: unnecessary for local sample data.
- Framework SPA: unnecessary runtime dependency and integration complexity.
- Microservices: inappropriate for one small browser page.
- Database-backed architecture: no persistence requirement.

## 4. Technology Choices

- HTML5 for semantic page structure.
- CSS for responsive presentation.
- JavaScript ES modules for browser logic.
- Node.js 20+ with `node:test` for unit and server tests.
- Playwright with Chromium for desktop and mobile-emulated UI tests.
- A local static development server for serving ES modules safely.

These choices follow the existing project documentation and README. No runtime packages are required.

## 5. Components

### 5.1 Page Shell — `src/index.html`
- Purpose: Provide semantic filter and results regions.
- Inputs: Static markup and script entry point.
- Outputs: Accessible DOM for controller and renderers.
- Dependencies: CSS and `src/main.js`.

### 5.2 Page Controller — `src/main.js`
- Purpose: Own current filter state and coordinate interactions.
- Responsibilities: Initialize UI, handle change/reset events, call domain filtering, render results.
- Inputs: Accommodation catalogue and filter-option data.
- Outputs: Updated selections and result set.
- Dependencies: Filter domain and UI modules.

### 5.3 Filter Domain — `src/domain/filter.js`
- Purpose: Implement the only filtering rule.
- Responsibilities: Apply AND semantics for amenities, OR semantics for property types, and AND semantics between groups.
- Inputs: Accommodation list and selected amenity/type sets.
- Outputs: Matching accommodation array.
- Dependencies: No browser or framework APIs.

### 5.4 Filter Panel — `src/ui/filterPanel.js`
- Purpose: Render amenity/property controls and reset control.
- Inputs: Option lists and current selections.
- Outputs: DOM events or state-change callbacks.
- Dependencies: Page shell and controller.

### 5.5 Results List — `src/ui/resultsList.js`
- Purpose: Render matching accommodations or an empty state.
- Inputs: Matching accommodations.
- Outputs: Results markup.
- Dependencies: Page shell.

### 5.6 Accommodation Data — `src/data/accommodations.js`
- Purpose: Supply synthetic catalogue records and filter options.
- Responsibilities: Preserve stable identifiers and amenities/property-type arrays.
- Inputs: None.
- Outputs: Immutable sample data and option lists.
- Dependencies: None.

### 5.7 Development Server — `scripts/serve.js`
- Purpose: Serve static files locally and support browser ES-module loading.
- Security behavior: Loopback-only binding, GET/HEAD only, restricted source path, traversal rejection, and security headers.

## 6. Data Architecture

### Accommodation entity
- `id`: unique string or stable integer
- `name`: display string
- `propertyType`: Hotel or Villa
- `amenities`: array containing supported amenity values

No database or persistence is used. Data remains in JavaScript memory and resets on page reload.

## 7. Filtering Model

```mermaid
flowchart LR
  User[Traveler] --> Panel[Filter Panel]
  Panel --> State[Page Controller / State]
  State --> Domain[Pure Filter Function]
  Catalogue[Accommodation Data] --> Domain
  Domain --> Results[Matching Results]
  Results --> Renderer[Results List]
  Renderer --> Page[Search Page]
```

Filter algorithm:
1. If no amenity or property type is selected, return the full catalogue.
2. If amenities are selected, include accommodation only when it contains every selected amenity.
3. If property types are selected, include accommodation only when its type matches at least one selection.
4. Apply amenity and property-type conditions together with AND.

## 8. State and Interaction Flow

```mermaid
sequenceDiagram
  participant User
  participant Panel
  participant Controller
  participant Domain
  participant Renderer

  User->>Panel: Change checkbox or reset
  Panel->>Controller: Emit selected values or reset
  Controller->>Domain: filter(accommodations, selections)
  Domain-->>Controller: matching list
  Controller->>Renderer: render matching list
  Renderer-->>User: Updated results or empty state
```

## 9. Security Architecture

- No authentication or authorization is required.
- No credentials or secrets are stored in source or configuration.
- The static server binds only to `127.0.0.1`.
- Only GET and HEAD requests are allowed.
- Path traversal and encoded traversal variants are rejected.
- Source is restricted to the `src/` directory.
- Content Security Policy and `nosniff` headers are provided.
- Filter values are compared against controlled option lists rather than interpreted as commands or HTML.
- Escape or safe DOM construction is used for accommodation content.

## 10. Accessibility and Responsive Architecture

- Use native checkbox inputs and a native reset button.
- Associate labels and fieldsets correctly.
- Preserve visible focus indicators.
- Render an announced empty state when appropriate.
- Keep the filter and results layout usable at desktop and 360×640 sizes.
- Do not rely on color alone for selection.

## 11. Error and Empty-State Handling

- No filters: render every accommodation.
- A valid filter with no matches: render a clear empty-state message.
- Invalid or unknown filter values: reject or ignore them by controlled value validation rather than modifying the domain rule.
- Rendering data: show a safe fallback rather than exposing internal errors.

## 12. Test Architecture

- Unit tests: pure filter logic and sample data in `node:test`.
- Static server tests: local serving, methods, traversal protection, and headers.
- UI tests: Playwright Chromium for desktop and mobile-emulated viewports.
- Verification coverage: filter combinations, reset behavior, no-match state, and keyboard/responsive behavior.

## 13. Deployment

The application is served by a local static server for development. Any static host may serve `src/` with equivalent CSP and `nosniff` headers. No build step or runtime backend is required.

## 14. Traceability

| Architecture Decision | Requirements |
|---|---|
| Browser-only modular monolith | FR-1–FR-12, NFR-5 |
| Pure filter domain module | BR-1–BR-4, FR-8–FR-9 |
| Controller owns selection state | FR-5–FR-8, FR-10–FR-11 |
| Native checkboxes and reset control | FR-5–FR-7, FR-10, NFR-1 |
| In-memory synthetic data | Data Requirements, no persistence constraint |
| Unit and Playwright testing | NFR-6, AC-1–AC-7 |
| Responsive and accessible markup | NFR-1–NFR-2 |
| Loopback static server restrictions | Security and access requirements |

## 15. Architectural Risks and Limitations

- The sample catalogue is non-persistent and is not a production inventory system.
- The architecture does not support URL sharing or saved filters.
- Browser support testing is limited to Chromium as documented.
- A static server is required because ES modules do not reliably load over `file://`.
- Additional catalogue fields or filter options would require data and UI updates.
