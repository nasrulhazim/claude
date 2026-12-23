<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/banner-dark.svg">
  <img alt="Claude Toolkit: idea, spec, design, build, test, ship" src="docs/assets/banner-light.svg" width="100%">
</picture>

[![Latest Version](https://img.shields.io/github/v/release/nasrulhazim/claude?style=flat-square)](https://github.com/nasrulhazim/claude/releases)
[![License](https://img.shields.io/github/license/nasrulhazim/claude?style=flat-square)](LICENSE)

I'm [Nasrul Hazim](https://nasrulhazim.com). I've been building Laravel apps, packages and training since 2015.
This is how I work, written down so Claude Code can work the same way: from a raw idea to a product that's live and supported.

## Install

```bash
curl -fsSL https://raw.githubusercontent.com/nasrulhazim/claude/main/install.sh | bash
```

This also installs [companion tools](docs/02-development/09-companions.md) and adds a few defaults to your `~/.claude/CLAUDE.md`.
To preview it first, add `-s -- --dry-run` after `bash`. Flags, plugin and manual install are in the [installation guide](docs/02-development/08-installation.md).

## Then just talk to it

English, Bahasa Malaysia or a mix, the way you'd say it to a teammate.

| You say | What you get |
|---|---|
| "kickoff produk baru" | Spec, blueprint, mockups, roadmap, brand, Laravel app, landing page and repos |
| "test ni kejap pass kejap fail" | The root cause, a fix, and a test so it stays fixed |
| "what's next" | A status report checked against your GitHub issues and the code |
| "launch video for this app" | A finished MP4 with music, voice and captions on one timeline |
| "jual barang ni" + photos | A price from real sales, a listing ready to paste, and replies to lowballers |
| "macam mana nak dapat lead" | Competitor research, ad copy, reel scripts and a small ads test |

## What's inside

| Part | What it does |
|---|---|
| **46 skills** | Know how to do the work; loaded only when needed |
| **24 agents** | Take on a role, from software architect to support analyst |
| **12 commands** | Start the jobs you repeat |

[Browse the full catalog →](docs/02-development/07-catalog.md)

## How I like to work

- **Plan first.** Scope, contracts and trade-offs get settled before code.
- **Measure, then optimise.** No baseline, no tuning.
- **A fix isn't done without a test.** Otherwise the bug comes back.
- **Answer first.** Every reply opens with a TLDR, then the tables.

## Go deeper

[Using skills](docs/02-development/04-using-skills.md) ·
[Using agents](docs/02-development/05-using-agents.md) ·
[Architecture](docs/01-architecture/) ·
[FAQ](docs/05-support/01-faq.md) ·
[Contributing](docs/02-development/02-workflows.md) ·
[Changelog](CHANGELOG.md)

Built on the [Kickoff](https://kickoff.my) Laravel baseline. MIT licensed. A personal project, not affiliated with Anthropic.
