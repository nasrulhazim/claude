# Code Deck and Checks

## Code deck

A generator (`code-deck.py`) clones the app at the base commit, applies every `issue-NN.patch`,
and renders each answer file as a full-file diff (added green, removed red, unchanged plain) in a
VS Code style page. Each lab's files are AES-GCM encrypted with that lab's key; the published page
holds only ciphertext. Two outputs:

| File | Holds | Publish? |
|---|---|---|
| `code.html` | Every answer in plain text | Never |
| `code-online.html` | Encrypted labs + unlock UI | Yes |

- Keys live in a local `code-keys.json` (mode 600). Never print or paste a key value.
- The page's database holds keys in an owner-only collection and opened keys in a readable one;
  the owner toggles "unlock" per lab after teaching it.
- A lab added later whose key is not in the database can be wrapped under a key that is
  (`under` + `wrap`), so the owner can still unlock it from the page.
- Each `LABS` entry lists exactly the files the patch changes, with a one-line note per file; the
  build fails if they differ.

## Check scripts

`checks/NN.sh` becomes the lab's last file, "check-it-works.sh". Line 1 is the note shown above it.
Extra files `checks/NN-0-*.yml|php|sh` appear before it (compose blocks, migrations, start steps).

Shape of a good check:

```bash
# Keep the queue running. Prepare, then cancel by hand, then verify.
# 1. Prepare: clean the table, find a free slot from two weeks ahead, create the record the fix acts on
php artisan tinker --execute='…; dump($status, $slot, Model::count());'
# 2. Look before
psql -c 'select … from …'
# 3. By hand: sign in as Staff, do the action in the UI
# 4. Verify: who owns the new record, its status
php artisan tinker --execute='…'
# 5. Look after, mail catcher, then the test
curl -s 'http://localhost:8025/api/v1/messages?limit=1'
php artisan test --filter=IssueNN
```

Make it rerunnable: truncate what it owns and search forward for the next free slot instead of a
fixed date.
