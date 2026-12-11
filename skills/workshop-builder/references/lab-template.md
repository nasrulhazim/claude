# LAB.md Template

~~~markdown
# Issue NN — <what the user sees, in their words>

**Day D · Morning|Afternoon · MM min** · `php artisan test --filter=IssueNN`

## Objective
<one sentence: the capability they build>

## What you will learn
- <skill 1>
- <skill 2>

## Your output
<the feature in one line>. N tests green.

## What users report
<the complaint as a user would write it: what they did, what happened, what they expected>

## Before you start
<only what this lab needs beyond the normal setup: services, compose blocks, builds, seeders>

```bash
git pull
docker compose up -d
php artisan migrate
```

## Reproduce
| Who | Sign in as | Window |
|---|---|---|
| Staff | `staff@<tenant>.example.test` / `password` | Normal |
| Admin | `admin@<tenant>.example.test` / `password` | Private |

1. **Staff:** book **<Room>**, <day> <start>–<end>.
2. **Admin:** <action>. <what goes wrong, in plain words>.
3. Run `php artisan test --filter=IssueNN`.

## Your task
<the behaviour to build, as rules; no class names>

## Check your fix
| # | Who | Do | You see |
|---|---|---|---|
| 1 | Terminal | Prepare the data (command below) | <expected output> |
| 2 | Staff | <the action by hand> | <result> |
| 3 | Student | <where to look> | <result>, email in the mail catcher |

```bash
<tinker or script that prepares the data only>
```

## Done when
- [ ] `php artisan test --filter=IssueNN` is green
- [ ] <the manual check above works>

## Stuck?
<one hint per likely wall, no code>
~~~

## Rules

| Rule | Why |
|---|---|
| Name tenant, role, window, record, day and time in every multi-role step | Pairs stop guessing which account and which room |
| One slot per lab, recorded in a table in `answers.md` | Labs never collide; the seeder can avoid those slots |
| Infra setup (compose service, env keys, ports, build) written in the lab | The lab is what participants follow; slides vanish |
| Plain English, short sentences, no solution hints | The pack goes to participants before the answer |
| Edit the `.md`, then `python3 materials/labs/build.py` | The HTML is generated; the build also checks links |
