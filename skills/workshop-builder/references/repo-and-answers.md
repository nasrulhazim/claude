# Repo and Answers

## Layout

| Path | What | Audience |
|---|---|---|
| `<app>/` | The app repo (its own git repo); README has an issue table and an "Answered so far" line | Everyone |
| `documentation/course/app-spec.md` | Issues, schedule, test policy | Trainer |
| `documentation/answers/answers.md` | Answer and demo script per issue | Trainer |
| `documentation/answers/patches/issue-NN.patch` | Made against the problems-only base commit | Trainer |
| `documentation/answers/main/issue-NN.patch` | Applies with `git am` on `main`, in order | Trainer |
| `materials/` | Guides + `labs/issue-NN/LAB.md` + `labs/build.py` → `dist/` | Participants |

The course folder itself is not a git repo; only the app is.

## Issue tests

- Pest feature tests in `tests/Issues/IssueNNTest.php`, behaviour only: HTTP in, response and
  database out. Never name a class, pattern or package, so any correct fix passes.
- 2–4 tests per issue. All red on the base commit; all green with the patch.
- A "time-dependent" lab sets the clock in the test (`TEST_TODAY` or `travelTo`) so it runs any day.

## Show an answer (demo, never committed)

```bash
git status -s                       # must be clean apart from known untracked files
git apply ../documentation/answers/main/issue-NN.patch
git add -A -- . ':!<worktrees>'     # never sweep untracked worktrees or lockfiles in
php artisan migrate --force         # if the patch adds a migration
php artisan horizon:terminate       # queue workers reload the new code
php artisan test --filter=IssueNN
```

Reset: `git reset --hard HEAD`, roll back any migration the patch added, restart workers.

## Push an answer (only when the user says the lab is done)

```bash
git reset --hard && git am -3 ../documentation/answers/main/issue-NN.patch
sed -i '' 's/^> Answered so far: .*/> Answered so far: Issues …, NN./' README.md
git add README.md && git commit --amend --no-edit
composer lint -- --test && composer analyse && ./vendor/bin/pest --testsuite=Arch && composer test:ci
git push origin main
```

- "commit" alone means commit, no push.
- If the 3-way merge needs a fix (lost import, conflict), amend it into the same answer commit and
  regenerate `issue-NN.patch` from that commit (`git format-patch -1 <sha> --stdout`, README left out).
- Tell participants what to run after `git pull`: `migrate`, a seeder, `npm run build`.

## Extra labs (added during the week)

- Build on a branch in a separate worktree (`git worktree add .wt-extra`), never on `main` while an
  answer is staged there.
- Two patches per lab: `extra-tests-NN.patch` (tests, migrations and seed data the tests need) and
  `issue-NN.patch` (the answer). Both must apply on `main` and after every earlier answer.
- A standalone lab does not depend on another extra lab's answer unless the user asks for that.
- README: add the issue rows and fix the "N problems" count in the tests commit.
