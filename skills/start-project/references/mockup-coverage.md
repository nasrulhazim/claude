# Mockup coverage checklist (step 3)

Load `ui-ux-sop` first. It routes app screens to `interface-design`, with `ui-ux-pro-max` as the data source.
Output goes to `documentation/mockups/`.

## 1. Lifecycle → screen map (write this table first)

The flow map (`documentation/flows/flows.json`) is the source of the screens. This table is the second check on it:
list the product's lifecycle from the spec, and give every step at least one screen. A step with no screen means a use
case is missing: add it to the flow map first, then draw. An example map, as a shape to copy:

| Lifecycle step | Screen |
|---|---|
| Overview | `01-dashboard` |
| Connect sources | `02-integrations` |
| Register what you operate on | `03-target-registration` |
| Approve / authorize (riskiest gate) | `04-authorization-review` |
| Start work | `05-new-scan` |
| Watch it run | `06-scan-run` |
| Read the result | `07-findings-report` |
| Pipeline integration | `08-cicd-gate` |
| Act on one item | `09-finding-triage` |
| History | `10-run-history` |
| Accountability | `11-audit-log` |
| **Reporting:** library | `12-reports-library` |
| **Reporting:** printable | `13-report-print` |
| **Reporting:** trend/posture | `14-posture-dashboard` |
| Help | `help-glossary` |

Add empty, error and denied states for the riskiest step (here, the scope/authorization gate).

## 2. Shared shell

- One `app.css` (sidebar, header, cards, tables, badges) and one `tokens.css` importing `../brand/tokens.css`.
- Every screen uses the same shell, nav order and active state. `index.html` links every screen by its current filename.
  When screens get renumbered, update the index (an index once still linked the old 5 filenames).
- Namespace component classes (`.badge--sev-high`, not `.chip.app`). A generic modifier like `.app` collided with
  a layout class and broke every badge.
- Label sample data as sample data.
- Every `<button>` and `<a>` carries `data-action="F-.."` from the flow map, or `data-inert="reason"`.

## 3. In-app glossary

- `help.js` adds `?` tooltips on jargon (SARIF, IDOR, RLS, …), with wording copied from `00-product/06-glossary.md`.
- `help-glossary.html` lists every term. One source, so a wording change lands in one place.

## 4. Look at it

- Render every screen in the browser at the user's current window size. **Never resize the window.**
- Screenshot it and actually look: badges, overflow, dark mode, contrast, empty columns.
- Run `node documentation/flows/flow-map.mjs check`, then `build`, and click each main route on the map.
- Then the three audit passes (`tally`, `reverse`, `walk`) with the mockups open. Fix and repeat until nothing is open.
- Fix, re-render and re-check. Don't report done from reading the code.
