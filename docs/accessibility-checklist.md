# Manual Accessibility Checklist

Template for the Verification stage (Stage 7). Results are intentionally empty: fill them with real observations and the tools actually used. WCAG 2.1 AA is used as a guideline, not a certification. Items that cannot be executed (for example no screen reader available) must be recorded as limitations, not marked as passed.

Run the page with `npm start` and open the printed address (default http://127.0.0.1:3000/).

Tester: Automated verification agent  Date: 2026-12-23  Tools and versions: Playwright 1.57.0, Chromium 143 (desktop and Pixel 5 emulation)

| ID | Check | Method | Pass criteria | Result (Pass / Fail / Not run) | Notes and evidence |
|---|---|---|---|---|---|
| MC-01 | Text contrast | No contrast-checking tool or visual inspection tool was available | At least 4.5:1 for normal text; at least 3:1 for large text and component boundaries | Not run | Must be manually measured. |
| MC-02 | Visible focus indicator | CSS and Playwright mobile/desktop rendering | Indicator at least 2 px, at least 3:1 against adjacent colors, never removed | Not run | CSS defines a 3 px orange `:focus-visible` outline; keyboard visual focus was not manually measured. |
| MC-03 | Touch target size at 360 px | Pixel 5 mobile-emulated Playwright project | At least 44 x 44 CSS px | Pass | Checkbox rows and Reset button use at least 44 px row or control height. Automated browser project passed. |
| MC-04 | Selected state not color alone | Source and browser structure inspection | Selected options identifiable by native checked state/checkmark | Pass | Native checkbox controls expose checked state and do not rely on card or text color alone. |
| MC-05 | Labels and structure | Playwright accessibility-role assertions | Present and meaningful fieldset/legend, labels, and results region | Pass | Desktop and mobile tests located Amenities and Property Type groups and named checkboxes. |
| MC-06 | Reflow | Mobile-emulated 360 px viewport | No horizontal scroll, no lost content | Pass (partial) | The 360 px Playwright project rendered successfully; 320 px and 200% zoom were not executed. |
| MC-07 | Screen reader | No screen reader was available | Result count and empty message announced politely; groups and checked state announced | Not run | Native controls and `role="status"` / `aria-live` markup are present, but live screen-reader behavior was not verified. |
| MC-08 | Browsers and viewports used | Review Playwright project configuration and output | Honest list of tested and untested environments | Pass | Chromium desktop and Pixel 5 emulation passed. Firefox, WebKit, and real mobile devices were not tested. |

Automated Playwright tests (desktop and mobile-emulated Chromium) cover part of MC-02, MC-03, MC-04, MC-05 and MC-06, but do not replace this checklist.
