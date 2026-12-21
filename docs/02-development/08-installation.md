# Installation

Installer flags, other ways to install, and the defaults the installer sets.

## Quick Install (everything)

```bash
# Remote — install all skills, agents and commands via curl
curl -fsSL https://raw.githubusercontent.com/nasrulhazim/claude/main/install.sh | bash
```

```bash
# Local — clone and install
git clone https://github.com/nasrulhazim/claude.git
cd claude
bash install.sh
```

Content is installed to `~/.claude/skills/`, `~/.claude/agents/` and `~/.claude/commands/` and available globally in Claude Code.

Useful flags:

```bash
bash install.sh --dry-run                     # preview without writing
bash install.sh --only kickoff-pest-testing   # install a single skill, agent or command
bash install.sh --no-companions               # skip every companion
bash install.sh --no-motion                   # skip only the motion skills (cinetic, reanimate, motionmaxxing, remotion-best-practices, cartoon-3d-short, line-art-animation, ffmpeg-skill, video-shotcraft ~65 MB, real-sfx, earshot)
bash install.sh --no-visual                   # skip only the visual skills (visualize ~140 MB, sprite-stacking)
bash install.sh --no-security                 # skip only security-audit
bash install.sh --no-marketing                # skip only claude-seo, instagram-agent and youtube-agent
bash install.sh --with-blender                # also connect Blender through MCP (opt-in, needs Blender and uv)
bash install.sh --with-hyperframes            # also install HyperFrames (opt-in)
bash install.sh --with-bughunter              # also install Claude-BugHunter (opt-in, offensive security)
bash install.sh --no-output-format            # skip the TLDR+table block in ~/.claude/CLAUDE.md
bash install.sh --no-ui-sop                   # skip the UI/UX SOP block in ~/.claude/CLAUDE.md
bash install.sh --no-project-start            # skip the Project Start block in ~/.claude/CLAUDE.md
bash install.sh --no-make-video               # skip the Video Work block in ~/.claude/CLAUDE.md
bash install.sh --no-browser-rules            # skip the browser-sessions block in ~/.claude/CLAUDE.md
```

## Plugin Marketplace

```bash
# In Claude Code
/plugin marketplace add nasrulhazim/claude
/plugin install claude-toolkit@claude
```

Use either the installer **or** the plugin — installing both duplicates the content in your setup.

## Manual Install (single item)

```bash
# Copy a skill directory into your project's .claude/skills/ folder
cp -r skills/kickoff-pest-testing /path/to/your-project/.claude/skills/

# Or a single agent / command
cp agents/code-reviewer.md /path/to/your-project/.claude/agents/
cp commands/docs.md /path/to/your-project/.claude/commands/
```

## Output Format

By default every response is **TLDR + tables** — a bold `**TLDR:**` line carrying the answer,
then the substance in markdown tables. The installer writes this as a delimited managed block
in `~/.claude/CLAUDE.md`, so it applies to every prompt and is replaced (never duplicated) on
reinstall. Skip it with `--no-output-format`.

Switch modes for a session with `/output`:

| Mode | Shape |
|---|---|
| `default` | TLDR line + tables. The baseline. |
| `tldr` | The TLDR line only. |
| `table` | Tables, prose only where a table cannot carry the meaning. |
| `verbose` | Full reasoning, trade-offs, alternatives, worked examples. |
| `bullets` | Flat bullet lists. |
| `narrative` | Flowing prose — post-mortems, proposals, non-technical readers. |
| `json` | One fenced JSON block, no surrounding prose. |
| `raw` | Command output, files or diffs verbatim, no commentary. |

A one-off instruction in your own prompt always wins for that reply ("explain in detail",
"just the table", "terangkan panjang"), then the session mode resumes. Safety caveats, unmet
requirements and failing tests are reported in **every** mode.

## Browser Sessions

Anything that opens a browser — Claude in Chrome, Playwright, Puppeteer, a preview server —
uses the window as you left it: your current screen size, full screen stays full screen. No
`resize_window`, no mobile emulation, no shrinking the window for a screenshot. Ask for it in
your own prompt ("check this at mobile width", "tengok kat mobile view") and that request only
is resized. Installed as its own managed block in `~/.claude/CLAUDE.md`; skip it with
`--no-browser-rules`.

## Kickoff.my Baseline

Many skills assume the [Kickoff.my](https://kickoff.my) bootstrap stack:

- Livewire 4 + Flux UI
- Pest (with arch testing)
- PHPStan / Larastan
- Rector
- Laravel Pint
- GitHub Actions CI
- Spatie Permission, Activity Log, Media Library

Skills build on top of this baseline rather than re-scaffolding what Kickoff already provides.
