# Implementation Plan

## 1. Project Information

- Project: Accommodation Search Amenity and Property Type Filters
- Architecture: Browser-only modular monolith
- Technology: HTML5, CSS, JavaScript ES modules, Node.js 20+, Node `node:test`, Playwright Chromium
- Source story: `input/user_story.md`

## 2. Repository State

The repository currently has many application and test files shown as deleted in Git status, while framework/report files are present. These deletions must be treated as existing user work and reviewed before implementation. The implementation plan will restore or recreate only files documented in the architecture and README, not unrelated files.

## 3. Implementation Objectives

1. Restore a runnable browser-only accommodation search page.
2. Render Amenities and Property Type filter controls.
3. Apply the approved AND/OR/AND filtering rules.
4. Reset filters and show an empty state.
5. Provide unit, server, and browser-level verification.

## 4. Dependency Order

```mermaid
flowchart LR
  Setup[Project setup] --> Data[Data module]
  Setup --> Server[Static server]
  Data --> Domain[Filter domain]
  Domain --> Controller[Page controller]
  Controller --> Panel[Filter panel]
  Controller --> Results[Results renderer]
  Panel --> Page[Search page shell]
  Results --> Page
  Page --> Unit[Unit/server tests]
  Page --> E2E[Playwright tests]
  Unit --> Review[Implementation review]
  E2E --> Review
```

## 5. Task Breakdown

### IMP-1: Establish or restore project configuration
- Description: Restore the documented package scripts and Playwright configuration without changing unrelated files.
- Related requirements: FR-1–FR-12, NFR-4–NFR-6
- Architecture components: Project setup, Node test tooling
- Expected files: `package.json`, `package-lock.json`, `playwright.config.js`
- Dependencies: Human approval to implement
- Priority: HIGH
- Expected outcome: Test and run commands are executable.
- Verification: Execute `npm run test:unit` and `npm run test:e2e` discovery.

### IMP-2: Restore the loopback static server
- Description: Restore a development server that serves only `src/`, allows GET/HEAD, blocks traversal, and sends required headers.
- Related requirements: NFR-5, Security and access requirements
- Architecture components: Development Server
- Expected files: `scripts/serve.js`
- Dependencies: IMP-1
- Priority: HIGH
- Expected outcome: ES modules run locally on a loopback address with security protections.
- Verification: Server unit tests and manual GET/HEAD checks.

### IMP-3: Define synthetic accommodation data and options
- Description: Create immutable sample data with stable IDs, names, property types, and amenity arrays. Export Amenities and Property Type options.
- Related requirements: FR-2, FR-4, Data Requirements
- Architecture components: Accommodation Data
- Expected files: `src/data/accommodations.js`
- Dependencies: IMP-1
- Priority: HIGH
- Expected outcome: The UI and filter module receive controlled sample records.
- Verification: Data unit tests and direct exports inspection.

### IMP-4: Implement pure filter logic
- Description: Implement reset/no-selection behavior, amenity AND semantics, property-type OR semantics, and group AND semantics. Unknown selections may be ignored for consistency and must be covered by tests.
- Related requirements: FR-5–FR-9, BR-1–BR-4, AC-2–AC-5
- Architecture components: Filter Domain
- Expected files: `src/domain/filter.js`
- Dependencies: IMP-3
- Priority: HIGH
- Expected outcome: A browser-independent pure function produces the correct matching array.
- Verification: Unit tests for no filters, single/multiple amenities, property types, combined groups, no matches, and unknown values.

### IMP-5: Create semantic page shell and styles
- Description: Build an accessible page containing filter and result regions and responsive styles.
- Related requirements: FR-1, FR-3, NFR-1–NFR-2, AC-1
- Architecture components: Page Shell
- Expected files: `src/index.html`, `src/styles.css`
- Dependencies: IMP-1
- Priority: HIGH
- Expected outcome: The page renders filter and results landmarks with mobile and desktop layouts.
- Verification: Playwright DOM, keyboard, and viewport checks.

### IMP-6: Implement filter-panel rendering and interactions
- Description: Render native checkbox fieldsets for amenities and property types plus a Reset filters button. Emit or directly return current selections to the controller.
- Related requirements: FR-1–FR-7, FR-10–FR-11, NFR-1, AC-1–AC-2, AC-6
- Architecture components: Filter Panel
- Expected files: `src/ui/filterPanel.js`
- Dependencies: IMP-3, IMP-5
- Priority: HIGH
- Expected outcome: Multiple selections are retained and reset is available.
- Verification: Unit/UI tests for controls and keyboard activation.

### IMP-7: Implement results rendering and empty state
- Description: Render matching accommodation cards and a clear empty-state message. Escape or safely construct dynamic text.
- Related requirements: FR-9, FR-12, AC-4, AC-7
- Architecture components: Results List
- Expected files: `src/ui/resultsList.js`
- Dependencies: IMP-3, IMP-5
- Priority: HIGH
- Expected outcome: Only matching accommodations are displayed and no-match state is visible.
- Verification: Playwright tests for matching and empty states.

### IMP-8: Implement page state coordination
- Description: Initialize state, subscribe to filter changes, run the pure domain function, and rerender results on every change. Handle reset by clearing all state.
- Related requirements: FR-8–FR-11, BR-5, AC-3, AC-5–AC-6
- Architecture components: Page Controller
- Expected files: `src/main.js`
- Dependencies: IMP-4, IMP-6, IMP-7
- Priority: HIGH
- Expected outcome: Selection changes update results immediately with no Apply action.
- Verification: Playwright end-to-end tests for live updates and reset.

### IMP-9: Add unit and server tests
- Description: Test filtering, data exports, server methods, source confinement, traversal rejection, and security headers.
- Related requirements: NFR-6, AC-2–AC-7
- Architecture components: Filter, data, and server test boundaries
- Expected files: `tests/filter.test.js`, `tests/data.test.js`, `tests/serve.test.js`
- Dependencies: IMP-2, IMP-3, IMP-4
- Priority: HIGH
- Expected outcome: Automated tests cover positive, negative, and edge behavior.
- Verification: Run `npm run test:unit` and require passing execution.

### IMP-10: Add Playwright UI tests
- Description: Test desktop and 360×640 Chromium behavior, live filtering, reset, empty state, and keyboard accessibility basics.
- Related requirements: FR-1–FR-12, NFR-1–NFR-3, NFR-6, AC-1–AC-7
- Architecture components: Browser UI
- Expected files: `tests/e2e/search.spec.js`
- Dependencies: IMP-5 through IMP-8
- Priority: HIGH
- Expected outcome: Browser behavior is exercised in automated Chromium tests.
- Verification: Run `npm run test:e2e`.

### IMP-11: Documentation and implementation review
- Description: Keep README setup/run/test instructions accurate and document the implemented filter behavior and known browser limitations.
- Related requirements: NFR-4
- Architecture components: Project documentation
- Expected files: `README.md`, accessibility checklist
- Dependencies: IMP-1 through IMP-10
- Priority: MEDIUM
- Expected outcome: A developer can install, run, and verify the project.
- Verification: Follow README setup and commands against actual environment.

## 6. Acceptance-Criteria Test Map

| Acceptance Criterion | Test Level | Planned Test |
|---|---|---|
| AC-1 | Playwright | Initial options and fieldsets are visible |
| AC-2 | Unit + Playwright | Multiple amenities/types produce combined active selections |
| AC-3 | Playwright | Results update after checkbox change without Apply/reload |
| AC-4 | Unit + Playwright | Amenity AND, property OR, cross-group AND |
| AC-5 | Unit + Playwright | No selections show all data |
| AC-6 | Playwright | Reset clears controls and restores all records |
| AC-7 | Unit + Playwright | No-match state is shown |

## 7. Risk Register

- Existing deletions may represent user work: restore only approved project files and review Git status before changes.
- ES modules require HTTP serving: use the documented local server rather than `file://`.
- Playwright browser may not be installed: run the documented Chromium install if permitted.
- Accessibility cannot be fully certified by automation: execute the manual checklist and document limitations.
- Browser coverage is limited to Chromium as approved.

## 8. Definition of Done

- The documented application files and tests exist.
- All approved acceptance criteria have automated or manual verification.
- Unit, server, and end-to-end tests execute successfully or failures are accurately reported.
- No credentials or secrets are added.
- No unrelated working-tree files are modified or committed.
- Implementation follows the approved requirements and architecture.
