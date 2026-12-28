<!-- claude-toolkit:project-start:start -->
## Project Start

**A new product starts with the `start-project` skill** (or the `project-starter` agent): "start a
new project", "kickoff produk baru", "mula projek baru", "spin off a new product".

| Rule | Detail |
|---|---|
| Layout | `~/Products/<code>/` holds `documentation/` (docs, blueprint, brand, mockups) and `platform/` (`<code>-app`, `<code>-web`) |
| Repos | `<org>/<code>-app` (Laravel via the latest Kickoff), `<org>/<code>-web` (landing page), `<org>/<code>-docs`, all **private** unless the user says otherwise |
| App baseline | Straight after `kickoff start`, without being asked: refined logo (golden ratio, rule of thirds, 16 px test) picked by the user from a review artifact, then installed in the app, favicons, manifest, mail and landing; branded auth, error and mail pages; rail sidebar; Turnstile on every public form; screenshots and a "how it works" explainer. Checklist: `start-project` → `references/app-baseline.md` |
| Flow map | Every project keeps `documentation/flows/` (requirement → use case → flow → action → mockup, current and future), published as its own artifact beside the blueprint. The page is the toolkit's own React Flow page, the same in every project: each use case opens as Use case, Flow, Actions, Mockups, with Current and Future in every step. No mockup before its actions pass, and no redesign of an existing app before its current state is mapped. Mockups are done when the three audit passes are. How: `product-blueprint` → `references/flow-map.md` |
| Announcement | A user-facing feature is finished when its announcement is ready: banner from the real screens, chat message to paste, email draft. Prepare it without being asked, hold it until users can get the update, and send only on the user's yes. How: `product-announcement` |
| Naming | Brand in everything users read, code name in everything developers type |
<!-- claude-toolkit:project-start:end -->
