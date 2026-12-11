# Lab Diagrams

One file per lab, `labs/NN.js`, built into one page (React Flow or similar) by `node build.mjs`.

```js
export default {
  n: NN, title: '<same as the lab title>',
  before: {
    nodes: {
      page: { at: [0, 0], kind: 'page', title: 'Cancel button' },
      ctrl: { at: [1, 0], kind: 'controller', title: 'BookingController', lines: ['cancel()'] },
      table: { at: [3, 0.7], kind: 'db', title: 'bookings table' },
    },
    links: ['page>ctrl', 'ctrl>table|cancelled'],          // a>b|label
  },
  after: { nodes: { /* … plus the new pieces, big: true for the star */ }, links: [ /* … */ ] },
  scenes: [
    { map: 'before', text: 'What goes wrong, one sentence.', on: ['page>ctrl'], bad: { table: 'Slot sits empty' } },
    { map: 'after',  text: 'What the fix does, one sentence.', on: ['ctrl>table', '=ctrl>mail'], good: { table: 'Booked' } },
  ],
};
```

| Field | Meaning |
|---|---|
| `at: [col, row]` | Grid position; fractions allowed |
| `kind` | `page`, `user`, `controller`, `action`, `job`, `event`, `mail`, `db`, `cache`, `queue`, `external` |
| `lines` | Small text under the title |
| `on` | Links lit in this scene; `=a>b` = lit at the same time as the previous one |
| `bad` / `good` | Badge text on a node for this scene |

Rules: 3–10 scenes; `before` scenes first; one sentence per scene; titles equal the lab title; day
groups in the app (`DAYS`) follow the real schedule. The page shows answers: keep it private until
the course ends.
