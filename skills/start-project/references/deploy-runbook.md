# Deploy runbook (domain, repos, Netlify)

Confirm repo visibility, the deploy and domain choices with the user **once**, in the intake message. Then run without asking again.

## Domain check

Run this **before** the name is final.

```bash
whois -h whois.mynic.my <brand>.my          # .my: "No match" / not found = available
whois <brand>.com | grep -iE 'no match|not found|registrar:'
curl -s -o /dev/null -w '%{http_code}\n' https://<brand>.netlify.app   # 404 = subdomain free
```

| Result | Do |
|---|---|
| `.my` free | Note "AVAILABLE at MYNIC on <date>" in spec + RESUME. Registration goes through an accredited .my registrar, and that's the user's call |
| Exact match is premium/taken | Don't pay before there's revenue. Suggest `get<brand>`, `<brand>app`, or the `.netlify.app` interim |
| Netlify subdomain 200 | Taken, so pick another site name |

Record everything in the spec's **Domains** table (domain, purpose, status, date checked).

## Repos

```bash
gh auth status
gh repo create <org>/<code>-docs --private      # or --public, as the user chose
gh repo create <org>/<code>-app  --private
gh repo create <org>/<code>-web  --private
```

| Folder | Repo |
|---|---|
| `documentation/` | `<code>-docs` |
| `platform/<code>-app/` | `<code>-app` (Kickoff already ran `git init`) |
| `platform/<code>-web/` | `<code>-web` (Astro was created with `--no-git`, so run `git init -b main`) |

If SSH push fails with "permission denied / repository not found" while `gh` is authed:

```bash
gh auth setup-git
git remote set-url origin https://github.com/<org>/<repo>.git
```

Before the first commit, check `.gitignore`: `node_modules/`, `dist/`, `.env`, `.netlify/`, `.taste-skill/`.
End commit messages with the attribution lines from the session's system reminder (the user's instructions win
if they differ). Never commit `.env`.

## Netlify

```bash
cd platform/<code>-web
npm run build
netlify sites:create --name <brand> --disable-linking   # site name = public brand, not code name
netlify link --id <site-id-from-previous-output>
netlify deploy --prod --dir dist
echo '.netlify/' >> .gitignore                          # if not already there
curl -sI https://<brand>.netlify.app | head -1          # expect 200
```

- This is a manual deploy. Auto-deploy from GitHub is an optional later step, so list it in RESUME next steps.
- Before deploying, grep `dist/` for the code name. It must not appear in visible copy, `<title>`, or OG/meta.
- Custom domain: once the user has registered it, add it with `netlify domains:add` or in the UI. List it as a next step.

## Laravel app

```bash
kickoff start <owner> <code>-app platform/<code>-app -n
# then in platform/<code>-app/.env and .env.example:
APP_NAME="<Brand>"
```

Host and deploy for the app are decided later (`deploy-app` skill). Record "host TBD" in the README repos table.
