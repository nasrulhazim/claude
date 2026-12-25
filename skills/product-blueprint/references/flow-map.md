# Flow Map

One file, `documentation/flows/flows.json`, holds the chain **use case → flow → action → mockup** twice:
once for the current state and once for the future state. A small tool checks it and draws it. Nobody
draws a screen that no action leads to, and nothing from today disappears without a reason.

## Set up

Run from the project root. The tool is one file with no dependencies (Node 22 or later).

```bash
mkdir -p documentation/flows
awk '/^```js/{f=1;next}/^```/{f=0}f' <skill dir>/references/flow-map-tool.md > documentation/flows/flow-map.mjs
node documentation/flows/flow-map.mjs init
```

| Command | Does |
|---|---|
| `check [gate]` | Checks up to that gate: `cases`, `flows`, `actions`, `mockups`. No gate = all. Exits 1 while anything is open |
| `build` | Writes `index.html`: a zoomable map with both states, every action as a table, and what changed. Open items show on the page |
| `promote <version>` | After a release: keeps `history/<version>.json`, then the future becomes the current |

```
documentation/flows/
├── flows.json          the source of truth, edited by hand or by Claude
├── flow-map.mjs        the tool
├── index.html          built, never edited
├── current/            screenshots of the real app
├── future/             mockups (HTML, or images)
└── history/            one file per release
```

## The four gates

Work in this order. Do not start a gate while the one before it is open.

| Gate | Write | Passes when |
|---|---|---|
| 1 `cases` | Who wants what, what starts it, when it is done, what can go wrong, how it is done today and how it will be done | Every use case has an actor, goal, trigger, success and a failure case |
| 2 `flows` | Screens and the main route of each use case, per state | Each main route is unbroken, and every screen can be reached |
| 3 `actions` | Every button, form, scan, notification and automatic step: what it does, where it goes, what shows when it fails | No action does nothing, no screen is a dead end, no button goes to two places, and every current action and screen has an answer |
| 4 `mockups` | One picture per screen, per state | Every control on an HTML mockup is an action, and every action of the screen is on it |

Show the user the map after gate 1 and after gate 3. Changing a line there costs nothing; changing a
finished mockup does.

## Which current state?

| Project | `current` |
|---|---|
| Redesign, repurpose or reorganise an existing app | Read it from the code, never from memory. Set `root` to the code folder, give every action a `src` (`file:line`) and every screen a screenshot of the running app |
| New product that replaces manual work | Map the manual way: paper form, spreadsheet, WhatsApp. Use kind `offline` for those steps |
| New product with nothing before it | `"current": { "none": "<the reason>" }`. The map then shows the future only |

Finish the current state before proposing the future one. A redesign that starts from the new screens
always loses something.

## Format

```json
{
  "product": "Name", "version": "1.4.0", "root": "../../platform/app",
  "useCases": [{
    "id": "UC-01", "title": "Ask for leave", "actor": "Staff",
    "goal": "Get days off approved.", "trigger": "Staff knows the dates",
    "success": "The approver has the request",
    "failure": ["Not enough days left: the form says how many remain"],
    "brs": ["BR-03", "BR-04"],
    "current": { "how": "A paper form, then a chat message to the manager.", "main": ["C-01", "C-02"] },
    "future": { "how": "One form that shows the balance.", "main": ["F-01", "F-02"] }
  }],
  "current": { "screens": {}, "actions": [] },
  "future": {
    "screens": {
      "form": { "title": "Leave form", "kind": "screen", "mockup": "future/form.html", "was": ["paper"], "why": "Shows the balance first" }
    },
    "actions": [{
      "id": "F-02", "uc": ["UC-01"], "from": "form", "trigger": "Send request", "on": "submit",
      "does": "Saves the request and tells the approver", "calls": "SubmitLeaveRequest",
      "fails": "Keeps what was typed and names the field to fix", "to": "sent",
      "was": ["C-02"], "why": "No more chat message"
    }]
  },
  "dropped": [{ "id": "C-05", "why": "The balance is on the form" }]
}
```

**Use case**

| Field | Rule |
|---|---|
| `current`, `future` | `how` in one sentence, `main` = the action ids of the shortest route, in order. Leave `current` out for a new use case and `future` out for a dropped one, and say `why` |
| `brs` | The requirement ids it covers. A Must requirement with no use case is a gap |

**Screen**

| Field | Rule |
|---|---|
| `kind` | `screen`, `sheet` (popup, dialog, drawer), `offline` (outside the system) or `done` (leaves the flow: maps app, payment page) |
| `mockup` | Path from `flows/`. `noMockup` with a reason when a picture adds nothing |
| `was` | Future only: the current screens it replaces. Leave it out when the screen is new |
| `end` | Why a screen has no way on, such as a receipt that is only read |
| `covers` | Current only: the route names or classes it stands for. Used with `inventory` |
| `width` | HTML mockup width in px. Default 390 |

**Action**

| Field | Rule |
|---|---|
| `trigger` | The exact words on the control, or the event. Conditions go in brackets: `Pay (balance due)` |
| `on` | `click` (default), `submit`, `scan`, `gesture`, `auto`, `push` or `offline` |
| `does` | What the system does, in plain words. "Opens the form" is enough |
| `calls` | The Action class, endpoint or job, when it changes data. Then `fails` is required |
| `to` | The next screen. The same screen when it stays in place (a toggle, a filter) |
| `uc` | Every use case that uses it. One button is one action, even when three use cases press it |
| `was`, `why` | Future only: the current actions it replaces, and why it changed |

Two buttons that go to the same place are two actions. Never merge them in the current state: that
duplication is usually what the redesign should remove.

## What happened to each action

The tool works it out from `was` and `dropped`:

| Result | Means |
|---|---|
| Same | Same words, same screens |
| Changed | One current action, now with other words or another place |
| Joined | Two or more current actions became one |
| New | Nothing like it today |
| Dropped | Gone, with a reason or the place that does it now |
| Lost | Nobody has said. Gate 3 stays open until someone does |

A lost action is a question for the user, not something to fill in with a guess.

## Nothing left out of the map

For an existing app, list every page the code has in `inventory`. Each entry must be in the `covers`
of a current screen, or in `excluded` with a reason.

```bash
php artisan route:list --method=GET --json | jq '[.[] | select(.name) | .name]'
```

Popups have no route. Search the code for them (`flux:modal`, `x-dialog`, `showModalBottomSheet`).

Keep the list honest with a test in the app:

```php
it('has every named page on the flow map', function () {
    $map = json_decode(file_get_contents(base_path('../../documentation/flows/flows.json')), true);

    $known = collect($map['current']['screens'])->pluck('covers')->flatten()
        ->merge(array_keys($map['excluded'] ?? []));

    $pages = collect(Route::getRoutes())
        ->filter(fn ($route) => in_array('GET', $route->methods()) && $route->getName())
        ->map->getName();

    expect($pages->diff($known)->values()->all())->toBe([]);
});
```

## Mockups that know their actions

HTML mockups carry the action id on each control. On the built map, pressing the control goes to
the next screen.

```html
<button data-action="F-02">Send request</button>
<a data-inert="Outside this release">Payroll</a>
```

Every `<button>` and `<a>` needs one or the other. A button in several use cases still has one id.
The mockup is a full page or a fragment. Linked local stylesheets and pictures are taken in; `:root` and `body` rules work, scripts
are removed. Image mockups are allowed, but the tool cannot read the buttons on them: compare them
with the action list by eye.

## After the release

1. `node documentation/flows/flow-map.mjs promote 1.4.0`
2. Take new screenshots of the released app into `current/` and fill in `src`. The gates stay open
   until this is done, so the next redesign starts from what was built, not from what was planned.
3. Commit `history/1.4.0.json` with the release.
