# Getting Started

## Prerequisites

- Git
- Bash 4.0+
- Claude Code CLI (for testing skills)

## Clone and Install

```bash
git clone \
  https://github.com/nasrulhazim/claude.git
cd claude
bash install.sh
```

Skills are copied to `~/.claude/skills/` and
available globally in Claude Code.

## Remote Install (All Skills)

```bash
curl -fsSL \
  https://raw.githubusercontent.com/nasrulhazim/claude/main/install.sh \
  | bash
```

## Manual Install (Single Skill)

```bash
cp -r skills/kickoff-pest-testing \
  /path/to/your-project/.claude/skills/
```

## Project Layout

```text
claude/
├── .claude-plugin/       # Plugin + marketplace manifests
├── skills/[skill-name]/
│   ├── SKILL.md          # Skill definition (YAML frontmatter + instructions)
│   └── references/       # Reference files (templates, patterns, examples)
├── agents/[agent-name].md      # Role agent definitions
├── commands/[command-name].md  # Slash command definitions
├── install.sh            # Installer (remote or local mode)
├── generate-manifest.sh  # Regenerates manifest.txt
├── manifest.txt          # Type-prefixed file list for remote installs
└── migrations.txt        # Rename/removal mappings applied by the installer
```

## Next Steps

- Read [CLAUDE.md](../../CLAUDE.md) for project
  conventions
- Read [Workflows](02-workflows.md) to learn how
  to create or modify skills
- Read [Architecture](../01-architecture/01-overview.md)
  for design decisions
