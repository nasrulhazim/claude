# Flow Map

One file, `documentation/flows/flows.json`, holds the chain **requirement → use case → flow → action →
mockup** twice: once for the current state and once for the future state. A small tool checks it and
draws it. Nobody draws a screen that no action leads to, nothing from today disappears without a
reason, and an audit proves that the mockups deliver what the requirements asked for.

## Two artifacts, two jobs

| Artifact | Holds | Reader's question |
|---|---|---|
| **Blueprint** (the main one) | Requirements, architecture, roadmap, delivery plan, and an overview of the flows: counts, one line per use case, audit result, link | Are we building the right thing, in the right order? |
| **Flow map** (this one, always separate) | Every use case, flow, action, screen, mockup, change and audit finding, for both states | What exactly happens when I press this? |

Publish the flow map as an artifact of its own, titled `<Product> flow map`, and republish the same one
after every round. Put the blueprint's address in `blueprint` in `flows.json`, and the flow map's
address in the blueprint's Flows tab, so each opens the other. Never copy the action list or the
mockups into the blueprint: two copies drift apart.

## The order for a redesign

The number of screens is a result, not a starting point.

1. **Study what exists.** List every flow, every screen in it, and every button on every screen, from
   the code. Photograph each screen in the running app. Do not judge yet.
2. **Look for the waste.** Buttons that go to the same place, one button that goes to different places
   depending on the day, steps that only show a message, screens that repeat each other.
3. **Restate the requirements.** Take them from the requirement documents, plus what the current
   screens show people really do. Write what a person must see or be able to do for each.
4. **Write the new use cases and flows** from those requirements, not from the old screens.
5. **Write every action** of the new flows, and say what each old action became.
6. **Count the screens.** Only now is the total known: `check` prints how many are kept, joined and new.
   Show the user this number before drawing.
7. **Draw the mockups one by one**, each from its own action list.
8. **Audit in three passes** and repeat until nothing is open.

A new product follows the same order. Step 1 is then the way people do the job today.

## Set up

Run from the project root. Two files, nothing to install (Node 22 or later). A project that already has an
older `flow-map.mjs` gets both files again, then `build`: `flows.json` stays as it is.

```bash
mkdir -p documentation/flows
cp <skill dir>/scripts/flow-map.mjs <skill dir>/scripts/flow-map-viewer.html documentation/flows/
node documentation/flows/flow-map.mjs init
```

| Command | Does |
|---|---|
| `check [gate]` | Checks up to that gate: `cases`, `flows`, `actions`, `mockups`, `audit`. No gate = all. Exits 1 while anything is open, and prints the screen count |
| `audit <pass>` | Prints the worksheet for one audit pass: `tally`, `reverse` or `walk` |
| `build` | Writes `index.html`, the standard page below. Open items show on the page |
| `promote <version>` | After a release: keeps `history/<version>.json`, then the future becomes the current |

```
documentation/flows/
├── flows.json          the source of truth, edited by hand or by Claude
├── flow-map.mjs        the tool
├── flow-map-viewer.html  the page it fills (React Flow), never edited
├── index.html          built, never edited
├── current/            screenshots of the real app
├── future/             mockups (HTML, or images)
└── history/            one file per release
```

## The page, the same in every project

Never draw another map page, and never restyle this one for a product. The mockups carry the product's own
look; the map around them does not. Someone who has read one project's map can read them all.

| Place | Shows |
|---|---|
| Overview | Every use case, how it is done today and how it will be done |
| A use case, step 1 **Use case** | Who, trigger, success, failures, requirements, Current beside Future |
| Step 2 **Flow** | React Flow canvas. The Current route above the Future route, side paths branching below, actions marked New or Changed |
| Step 3 **Actions** | The Current table, with what each action becomes, then the Future table, with what it was and why |
| Step 4 **Mockups** | React Flow board. A Current row of screenshots and a Future row of mockups, numbered buttons, lines to the screens they open |
| All screens, What changes, Audit | The same map across every use case |

A use case that is new shows "Not possible today" as its Current, in every step. Send the user to a use case, not
to a loose mockup: a picture without its use case, flow and actions is not ready to be judged.

The page is built in `scripts/viewer/` (`npm install && npm run build`). Projects only need the built file.

## The five gates

Work in this order. Do not start a gate while the one before it is open.

| Gate | Write | Passes when |
|---|---|---|
| 1 `cases` | The requirements with what is expected of each. Then who wants what, what starts it, when it is done, what can go wrong, how it is done today and how it will be done | Requirements and use cases tally both ways: no requirement without a use case, no use case without a requirement. Each use case has an actor, goal, trigger, success and a failure case |
| 2 `flows` | Screens and the main route of each use case, per state | Each main route is unbroken, and every screen can be reached |
| 3 `actions` | Every button, form, scan, notification and automatic step: what it does, where it goes, what shows when it fails | No action does nothing, no screen is a dead end, no button goes to two places, every current action and screen has an answer, and every requirement ends on an action or a screen |
| 4 `mockups` | One picture per screen, per state | Every control on a mockup is an action, and every action of the screen is on it |
| 5 `audit` | Three passes over the finished mockups, with their findings | Each pass was done on the design as it is now, and nothing is open |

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
  "blueprint": "https://…",
  "requirements": [{
    "id": "BR-03", "text": "Staff can ask for leave", "priority": "Must",
    "expect": "The balance is visible before sending, and the approver is named after", "met": ["F-02"]
  }],
  "useCases": [{
    "id": "UC-01", "title": "Ask for leave", "actor": "Staff",
    "goal": "Get days off approved.", "trigger": "Staff knows the dates",
    "success": "The approver has the request",
    "failure": ["Not enough days left: the form says how many remain"],
    "brs": ["BR-03"],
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
  "dropped": [{ "id": "C-05", "why": "The balance is on the form" }],
  "audits": []
}
```

**Requirement**

| Field | Rule |
|---|---|
| `id`, `text`, `priority` | Copied from the requirement document. Keep its ids |
| `expect` | What a person must see or be able to do. Something you can point at on a mockup, not "easy to use" |
| `met` | The future actions or screens that deliver it. They must belong to a use case that lists this requirement in `brs` |
| `out` | The reason it is not in this release. Then `expect` and `met` are not needed |

**Use case**

| Field | Rule |
|---|---|
| `current`, `future` | `how` in one sentence, `main` = the action ids of the shortest route, in order. Leave `current` out for a new use case and `future` out for a dropped one, and say `why` |
| `brs` | The requirement ids it covers |

**Screen**

| Field | Rule |
|---|---|
| `kind` | `screen`, `sheet` (popup, dialog, drawer), `offline` (outside the system) or `done` (leaves the flow: maps app, payment page) |
| `mockup` | Path from `flows/`. `noMockup` with a reason when a picture adds nothing. Not allowed on a current screen that a future screen replaces: that one needs its screenshot |
| `was` | Future only: the current screens it replaces. Leave it out when the screen is new |
| `controls` | Image mockups only: every control drawn on it, with its action id or a reason: `{ "Send": "F-02", "Back": "Goes back one page" }`. An empty value stays open |
| `states` | Other looks of the same screen, each with a `name` and a `mockup`: empty, loading, error, last step done |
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
are removed. The tool cannot read the buttons on an image
mockup: look at the picture and list them in `controls`. List what is drawn, not what should be there.

Draw the states that carry the flow, not only the resting one. If "Next" appears after the last photo is
in, a mockup must show that moment, or the walk stops there.

## The audit: three passes

One look is not enough, because each pass finds what the others cannot.

| Pass | Direction | Finds |
|---|---|---|
| 1 `tally` | Requirement → use case → action → mockup | A requirement that has an action on paper, but the mockup does not show what was expected |
| 2 `reverse` | Mockup → action → use case → requirement | Controls that do nothing, and things nobody asked for |
| 3 `walk` | As the person, one use case at a time, on the mockups alone, first the main route and then each failure | A step that cannot be done, a missing state, a word that means two things, a dead stop |

For each pass:

1. `node documentation/flows/flow-map.mjs audit <pass>` prints what to judge, line by line.
2. **Open the mockup for every line** and compare it with `expect`. The list says an action exists; only
   the picture says whether it is really there. Do not judge from `flows.json` alone.
3. Add the printed entry to `audits`, with one finding per problem. No finding is also a result: use `[]`.
4. Fix in this order: requirement, use case, action, mockup. Then run the pass again as the next round.

| Status | Use when |
|---|---|
| `open` | Not dealt with yet |
| `fixed` | Changed in the map or the mockup in this round, and looked at again |
| `accepted` | The user chose to leave it. `note` says who and why |

Any change to the map or to a mockup makes earlier passes **out of date**, so a fix is always looked at
again. Expect two or three rounds. After three, stop and give the user the open findings to decide.

Where separate agents are available and the user is fine with using them, let one that did not draw the
mockups do the `walk`. Otherwise do it yourself, after closing the design files, and say so in `by`.

## After the release

1. `node documentation/flows/flow-map.mjs promote 1.4.0`
2. Take new screenshots of the released app into `current/` and fill in `src`. The gates stay open
   until this is done, so the next redesign starts from what was built, not from what was planned.
3. Commit `history/1.4.0.json` with the release.
