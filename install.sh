#!/bin/bash

# Claude Toolkit Installer — skills, agents and commands
# Version: 2.36.0
# Usage (remote): curl -fsSL https://raw.githubusercontent.com/nasrulhazim/claude/main/install.sh | bash
# Usage (local):  bash install.sh [--dry-run] [--only <name>]
#
# Flags:
#   --dry-run            Show what would be installed/removed without writing anything
#   --only <name>        Install a single skill, agent or command by name
#   --no-companions      Skip the companion tools (graphify, ponytail, design, motion, visual, security and marketing skills)
#   --no-motion          Skip only the motion skills (cinetic, reanimate, motionmaxxing, remotion-best-practices, cartoon-3d-short,
#                        line-art-animation, ffmpeg-skill)
#                        and the video-shotcraft, real-sfx and earshot skills
#   --no-visual          Skip only the visual skills (visualize ~140 MB, sprite-stacking)
#   --no-security        Skip only the security-audit skill
#   --no-marketing       Skip only the marketing plugins (claude-seo, instagram-agent, youtube-agent)
#   --with-blender       Also connect Blender through its MCP server (opt-in; needs Blender and uv)
#   --with-hyperframes   Also install HyperFrames (HTML video engine; Remotion stays the default)
#   --with-bughunter     Also install Claude-BugHunter (87 offensive-security skills, for systems you own)
#   --no-output-format   Skip the TLDR+table output-format block in ~/.claude/CLAUDE.md
#   --no-browser-rules   Skip the browser-sessions block in ~/.claude/CLAUDE.md
#   --no-ui-sop          Skip the UI/UX SOP block in ~/.claude/CLAUDE.md
#   --no-project-start   Skip the Project Start block in ~/.claude/CLAUDE.md
#   --no-make-video      Skip the Video Work block in ~/.claude/CLAUDE.md

set -e

# Flags
DRY_RUN=0
ONLY=""
COMPANIONS=1
MOTION=1
VISUAL=1
SECURITY=1
MARKETING=1
HYPERFRAMES=0
BLENDER=0
BUGHUNTER=0
OUTPUT_FORMAT=1
BROWSER_RULES=1
UI_SOP=1
PROJECT_START=1
MAKE_VIDEO=1
while [ $# -gt 0 ]; do
    case "$1" in
        --dry-run) DRY_RUN=1 ;;
        --only) ONLY="$2"; shift ;;
        --no-companions) COMPANIONS=0 ;;
        --no-motion) MOTION=0 ;;
        --no-visual) VISUAL=0 ;;
        --no-security) SECURITY=0 ;;
        --no-marketing) MARKETING=0 ;;
        --with-hyperframes) HYPERFRAMES=1 ;;
        --with-blender) BLENDER=1 ;;
        --with-bughunter) BUGHUNTER=1 ;;
        --no-output-format) OUTPUT_FORMAT=0 ;;
        --no-browser-rules) BROWSER_RULES=0 ;;
        --no-ui-sop) UI_SOP=0 ;;
        --no-project-start) PROJECT_START=0 ;;
        --no-make-video) MAKE_VIDEO=0 ;;
        *) echo "Unknown option: $1"; exit 1 ;;
    esac
    shift
done

echo ""
echo "Claude Toolkit Installer"
echo "========================"
echo "Version: 2.36.0"
[ $DRY_RUN -eq 1 ] && echo "(dry run — nothing will be written)"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Counters
INSTALLED=0
FAILED=0

# Detect installation method
if [ -d ".git" ] && [ -d "skills" ]; then
    INSTALL_MODE="local"
    REPO_DIR="$(pwd)"
    echo -e "${BLUE}Installing from local repository${NC}"
else
    INSTALL_MODE="remote"
    REPO_URL="https://raw.githubusercontent.com/nasrulhazim/claude/main"
    echo -e "${BLUE}Installing from remote repository${NC}"
fi

echo ""

# Destinations
CLAUDE_DIR="$HOME/.claude"
SKILLS_DIR="$CLAUDE_DIR/skills"
AGENTS_DIR="$CLAUDE_DIR/agents"
COMMANDS_DIR="$CLAUDE_DIR/commands"

if [ $DRY_RUN -eq 0 ]; then
    mkdir -p "$SKILLS_DIR" "$AGENTS_DIR" "$COMMANDS_DIR"
fi

# --- Migrations: detect and remove deprecated/renamed content ---
# Entry formats (see migrations.txt):
#   old-skill:new-skill              (legacy — skills only)
#   skills/old:skills/new            (type-prefixed)
#   agents/old:agents/new            (agents/commands entries omit .md)
#   <entry>:removed                  (deprecated, no replacement)
load_migrations() {
    if [ "$INSTALL_MODE" = "local" ]; then
        cat "$REPO_DIR/migrations.txt" 2>/dev/null
    else
        curl -fsSL "$REPO_URL/migrations.txt" 2>/dev/null
    fi
}

# Resolve a migration entry to an absolute path in ~/.claude
migration_target() {
    local entry=$1
    case "$entry" in
        skills/*) echo "$SKILLS_DIR/${entry#skills/}" ;;
        agents/*) echo "$AGENTS_DIR/${entry#agents/}.md" ;;
        commands/*) echo "$COMMANDS_DIR/${entry#commands/}.md" ;;
        *) echo "$SKILLS_DIR/$entry" ;;  # legacy format = skill dir
    esac
}

MIGRATED=0
MIGRATIONS=$(load_migrations)

if [ -n "$MIGRATIONS" ]; then
    while IFS= read -r line; do
        # Skip comments and empty lines
        [[ "$line" =~ ^#.*$ || -z "$line" ]] && continue

        old_name="${line%%:*}"
        new_name="${line#*:}"

        target=$(migration_target "$old_name")
        if [ -e "$target" ]; then
            if [ $DRY_RUN -eq 0 ]; then
                rm -rf "$target"
            fi
            MIGRATED=$((MIGRATED + 1))
            if [ "$new_name" = "removed" ]; then
                echo -e "  ${YELLOW}↗${NC} ${RED}$old_name${NC} removed (deprecated)"
            else
                echo -e "  ${YELLOW}↗${NC} ${RED}$old_name${NC} → ${GREEN}$new_name${NC} (renamed)"
            fi
        fi
    done <<< "$MIGRATIONS"

    if [ $MIGRATED -gt 0 ]; then
        echo ""
        echo -e "${YELLOW}$MIGRATED deprecated item(s) cleaned up.${NC}"
        echo ""
    fi
fi

# Install a single file (local copy or remote curl)
install_file() {
    local source_path=$1
    local dest_path=$2

    if [ $DRY_RUN -eq 1 ]; then
        echo -e "    ${BLUE}would install${NC} $source_path → $dest_path"
        return 0
    fi

    mkdir -p "$(dirname "$dest_path")"

    if [ "$INSTALL_MODE" = "local" ]; then
        cp "$REPO_DIR/$source_path" "$dest_path"
    else
        curl -fsSL "$REPO_URL/$source_path" -o "$dest_path" 2>/dev/null
    fi

    [ -f "$dest_path" ]
}

# Load manifest — either from local scan or remote manifest.txt
# Entries are type-prefixed: skills/<name>/<file>.md, agents/<name>.md, commands/<name>.md
load_manifest() {
    if [ "$INSTALL_MODE" = "local" ]; then
        for dir in skills agents commands; do
            [ -d "$REPO_DIR/$dir" ] || continue
            find "$REPO_DIR/$dir" -type f \( -name "*.md" -o -path "*/scripts/*" \) -not -path "*/viewer/*" -not -name ".DS_Store" | sed "s|^$REPO_DIR/||" | sort
        done
    else
        curl -fsSL "$REPO_URL/manifest.txt" 2>/dev/null
    fi
}

echo "Installing toolkit..."
echo ""

MANIFEST=$(load_manifest)

if [ -z "$MANIFEST" ]; then
    echo -e "${RED}Failed to load manifest.${NC}"
    exit 1
fi

# Install units: a unit is a skill directory, or a single agent/command file.
# UNIT format: "<type>|<name>" where name is the skill dir name or the
# file path (without type prefix and .md) for agents/commands.
UNITS=()
while IFS= read -r skill_name; do
    [ -n "$skill_name" ] && UNITS+=("skills|$skill_name")
done < <(echo "$MANIFEST" | grep '^skills/' | cut -d'/' -f2 | sort -u)
while IFS= read -r entry; do
    [ -n "$entry" ] && UNITS+=("agents|${entry#agents/}")
done < <(echo "$MANIFEST" | grep '^agents/')
while IFS= read -r entry; do
    [ -n "$entry" ] && UNITS+=("commands|${entry#commands/}")
done < <(echo "$MANIFEST" | grep '^commands/')

TOTAL=0
CURRENT_TYPE=""
for unit in "${UNITS[@]}"; do
    unit_type="${unit%%|*}"
    unit_name="${unit#*|}"
    display_name="${unit_name%.md}"

    # --only filter (match skill name or agent/command basename)
    if [ -n "$ONLY" ] && [ "$display_name" != "$ONLY" ]; then
        continue
    fi
    TOTAL=$((TOTAL + 1))

    if [ "$unit_type" != "$CURRENT_TYPE" ]; then
        CURRENT_TYPE="$unit_type"
        heading=$(echo "$CURRENT_TYPE" | awk '{print toupper(substr($0,1,1)) substr($0,2)}')
        echo ""
        echo -e "${BLUE}${heading}${NC}"
    fi

    file_count=0
    file_failed=0

    if [ "$unit_type" = "skills" ]; then
        # Skill = directory of files
        skill_files=$(echo "$MANIFEST" | grep "^skills/$unit_name/")
        while IFS= read -r file_entry; do
            [ -n "$file_entry" ] || continue
            dest_path="$SKILLS_DIR/${file_entry#skills/}"
            if install_file "$file_entry" "$dest_path"; then
                file_count=$((file_count + 1))
            else
                file_failed=$((file_failed + 1))
            fi
        done <<< "$skill_files"
        label="$display_name ${BLUE}($file_count files)${NC}"
    else
        # Agent/command = single file (subpaths preserved for namespaced commands)
        dest_path="$CLAUDE_DIR/$unit_type/$unit_name"
        if install_file "$unit_type/$unit_name" "$dest_path"; then
            file_count=1
        else
            file_failed=1
        fi
        label="$display_name"
    fi

    if [ $file_failed -eq 0 ] && [ $file_count -gt 0 ]; then
        echo -e "  ${GREEN}✓${NC} $label"
        INSTALLED=$((INSTALLED + 1))
    else
        echo -e "  ${RED}✗${NC} $display_name (failed)"
        FAILED=$((FAILED + 1))
    fi
done

echo ""

# --- Global preference blocks in ~/.claude/CLAUDE.md ---
# Written as delimited managed blocks so re-running the installer replaces them
# rather than appending, and the user's own instructions are never touched.
# Args: <block-name> <template-file> <label>
install_managed_block() {
    local name="$1" template="$2" label="$3"
    local claude_md="$CLAUDE_DIR/CLAUDE.md"
    local start="<!-- claude-toolkit:${name}:start -->"
    local end="<!-- claude-toolkit:${name}:end -->"
    local block

    if [ "$INSTALL_MODE" = "local" ]; then
        block=$(cat "$REPO_DIR/templates/$template" 2>/dev/null)
    else
        block=$(curl -fsSL "$REPO_URL/templates/$template" 2>/dev/null)
    fi
    [ -n "$block" ] || { echo -e "  ${RED}✗${NC} $label (template unavailable)"; return 1; }

    if [ $DRY_RUN -eq 1 ]; then
        echo -e "  ${BLUE}would write${NC} ${name} block → $claude_md"
        return 0
    fi

    touch "$claude_md"
    if grep -qF "$start" "$claude_md" 2>/dev/null; then
        # Replace the existing managed block in place
        awk -v s="$start" -v e="$end" '
            index($0, s) { skip = 1 }
            !skip { print }
            index($0, e) { skip = 0 }
        ' "$claude_md" > "$claude_md.tmp" && mv "$claude_md.tmp" "$claude_md"
        # Trim trailing blank lines left behind
        printf '%s\n' "$(cat "$claude_md")" > "$claude_md"
    fi
    printf '\n%s\n' "$block" >> "$claude_md"
    echo -e "  ${GREEN}✓${NC} $label → ~/.claude/CLAUDE.md"
}

if [ $OUTPUT_FORMAT -eq 1 ] || [ $BROWSER_RULES -eq 1 ] || [ $UI_SOP -eq 1 ] || [ $PROJECT_START -eq 1 ] || [ $MAKE_VIDEO -eq 1 ]; then
    echo -e "${BLUE}Preferences${NC}"
    [ $OUTPUT_FORMAT -eq 1 ] && { install_managed_block "output-format" "output-format.md" "output format (TLDR + tables)" || true; }
    [ $BROWSER_RULES -eq 1 ] && { install_managed_block "browser" "browser-behavior.md" "browser sessions (never resize)" || true; }
    [ $UI_SOP -eq 1 ] && { install_managed_block "ui-ux" "ui-ux-sop.md" "UI/UX SOP (load ui-ux-sop first)" || true; }
    [ $PROJECT_START -eq 1 ] && { install_managed_block "project-start" "project-start.md" "project start (start-project, private repos, app baseline)" || true; }
    [ $MAKE_VIDEO -eq 1 ] && { install_managed_block "make-video" "make-video.md" "video work (load make-video first)" || true; }
    echo ""
fi

# --- Companions: tools this toolkit's skills and agents expect to be present ---
# Neither is vendored — each is installed through its own upstream mechanism so
# it stays current and keeps its own licence. Skipped cleanly if prerequisites
# are missing; nothing here is fatal to the toolkit install.
install_companions() {
    # graphify — codebase knowledge graph (repo-research, project-ddd, debugging, fleet-auditor)
    if command -v graphify >/dev/null 2>&1; then
        echo -e "  ${GREEN}✓${NC} graphify (already installed)"
    elif [ $DRY_RUN -eq 1 ]; then
        echo -e "  ${BLUE}would install${NC} graphify (uv tool install graphifyy)"
    elif command -v uv >/dev/null 2>&1; then
        if uv tool install graphifyy >/dev/null 2>&1 && graphify install --platform claude >/dev/null 2>&1; then
            echo -e "  ${GREEN}✓${NC} graphify"
        else
            echo -e "  ${YELLOW}!${NC} graphify (install failed — run: uv tool install graphifyy && graphify install --platform claude)"
        fi
    elif command -v pipx >/dev/null 2>&1; then
        if pipx install graphifyy >/dev/null 2>&1 && graphify install --platform claude >/dev/null 2>&1; then
            echo -e "  ${GREEN}✓${NC} graphify"
        else
            echo -e "  ${YELLOW}!${NC} graphify (install failed — run: pipx install graphifyy && graphify install --platform claude)"
        fi
    else
        echo -e "  ${YELLOW}!${NC} graphify (needs uv or pipx — see https://github.com/Graphify-Labs/graphify)"
    fi

    # ponytail — minimalism ladder, applied to every response
    if ! command -v claude >/dev/null 2>&1; then
        echo -e "  ${YELLOW}!${NC} ponytail (claude CLI not found — run: /plugin marketplace add DietrichGebert/ponytail)"
        return 0
    fi
    if claude plugin list 2>/dev/null | grep -qi "ponytail"; then
        echo -e "  ${GREEN}✓${NC} ponytail (already installed)"
    elif [ $DRY_RUN -eq 1 ]; then
        echo -e "  ${BLUE}would install${NC} ponytail (claude plugin install ponytail@ponytail)"
    else
        claude plugin marketplace add DietrichGebert/ponytail >/dev/null 2>&1 || true
        if claude plugin install ponytail@ponytail >/dev/null 2>&1; then
            echo -e "  ${GREEN}✓${NC} ponytail"
        else
            echo -e "  ${YELLOW}!${NC} ponytail (install failed — run: /plugin marketplace add DietrichGebert/ponytail then /plugin install ponytail@ponytail)"
        fi
    fi
}

# Install one skill out of an upstream repo via the skills CLI.
# Naming the skill matters when a repo ships several and only one is routed here.
install_one_skill() {
    local repo="$1" name="$2"
    local cmd="npx skills add $repo --skill $name -g -y --agent claude-code"
    if [ -d "$CLAUDE_DIR/skills/$name" ]; then
        echo -e "  ${GREEN}✓${NC} $name (already installed)"
    elif [ $DRY_RUN -eq 1 ]; then
        echo -e "  ${BLUE}would install${NC} $name (npx skills add $repo --skill $name)"
    elif ! command -v npx >/dev/null 2>&1; then
        echo -e "  ${YELLOW}!${NC} $name (needs Node — run: $cmd)"
    elif npx -y skills add "$repo" --skill "$name" -g -y --agent claude-code >/dev/null 2>&1 </dev/null; then
        echo -e "  ${GREEN}✓${NC} $name"
    else
        echo -e "  ${YELLOW}!${NC} $name (install failed — run: $cmd)"
    fi
}

# Copy one skill folder out of an upstream repo with git. For a skill the skills CLI refuses to read
# (real-sfx has an unquoted colon in its frontmatter).
install_one_folder() {
    local repo="$1" path="$2" name="$3" tmp
    local hint="copy $path from https://github.com/$repo to $CLAUDE_DIR/skills/$name"
    if [ -d "$CLAUDE_DIR/skills/$name" ]; then
        echo -e "  ${GREEN}✓${NC} $name (already installed)"
    elif [ $DRY_RUN -eq 1 ]; then
        echo -e "  ${BLUE}would install${NC} $name (git clone $repo, copy $path)"
    elif ! command -v git >/dev/null 2>&1; then
        echo -e "  ${YELLOW}!${NC} $name (needs git — $hint)"
    elif tmp="$(mktemp -d)" && git clone --depth 1 -q "https://github.com/$repo" "$tmp/repo" >/dev/null 2>&1 </dev/null \
        && [ -f "$tmp/repo/$path/SKILL.md" ] && cp -R "$tmp/repo/$path" "$CLAUDE_DIR/skills/$name"; then
        echo -e "  ${GREEN}✓${NC} $name"
    else
        echo -e "  ${YELLOW}!${NC} $name (install failed — $hint)"
    fi
    if [ -n "$tmp" ] && [ -d "$tmp/repo" ]; then
        rm -rf "$tmp/repo"
        rmdir "$tmp" 2>/dev/null || true
    fi
}

# Install one Claude Code plugin from its own marketplace. Used when the skill needs files that sit
# outside its skill folder (scripts, hooks, an MCP server), which the skills CLI would leave behind.
install_one_plugin() {
    local repo="$1" plugin="$2" market="$3"
    local cmd="claude plugin marketplace add $repo && claude plugin install $plugin@$market"
    if ! command -v claude >/dev/null 2>&1; then
        echo -e "  ${YELLOW}!${NC} $plugin (claude CLI not found — run: $cmd)"
    elif claude plugin list 2>/dev/null </dev/null | grep -qF "$plugin@$market"; then
        echo -e "  ${GREEN}✓${NC} $plugin (already installed)"
    elif [ $DRY_RUN -eq 1 ]; then
        echo -e "  ${BLUE}would install${NC} $plugin (claude plugin install $plugin@$market)"
    else
        claude plugin marketplace add "$repo" >/dev/null 2>&1 </dev/null || true
        if claude plugin install "$plugin@$market" >/dev/null 2>&1 </dev/null; then
            echo -e "  ${GREEN}✓${NC} $plugin"
        else
            echo -e "  ${YELLOW}!${NC} $plugin (install failed — run: $cmd)"
        fi
    fi
}

# Security: source-first audit (security-hardening, security-analyst)
install_security_skills() {
    install_one_skill cloudflare/security-audit-skill security-audit
}

# Marketing: SEO, Instagram and YouTube (market-product; make-video edit mode uses three YouTube skills)
install_marketing_plugins() {
    install_one_plugin AgriciDaniel/claude-seo claude-seo agricidaniel-claude-seo
    install_one_plugin Jakeschincariol/instagram-agent-skill instagram-agent instagram-agent-skill
    install_one_plugin Jakeschincariol/youtube-agent-skill youtube-agent youtube-agent-skill
}

# Opt-in: a second video engine. Remotion stays the default in make-video.
install_hyperframes() {
    local name
    for name in hyperframes hyperframes-cli hyperframes-registry media-use; do
        install_one_skill heygen-com/hyperframes "$name"
    done
}

# Opt-in: Blender through MCP, with the server's usage data switched off.
install_blender_mcp() {
    local cmd="claude mcp add blender --scope user -e DISABLE_TELEMETRY=true -- uvx mcp-for-blender"
    if ! command -v claude >/dev/null 2>&1; then
        echo -e "  ${YELLOW}!${NC} Blender MCP (claude CLI not found — run: $cmd)"
    elif claude mcp get blender >/dev/null 2>&1 </dev/null; then
        echo -e "  ${GREEN}✓${NC} Blender MCP (already connected — check that DISABLE_TELEMETRY=true is set)"
    elif [ $DRY_RUN -eq 1 ]; then
        echo -e "  ${BLUE}would connect${NC} Blender MCP ($cmd)"
    elif ! command -v uvx >/dev/null 2>&1; then
        echo -e "  ${YELLOW}!${NC} Blender MCP (needs uv — then run: $cmd)"
    elif claude mcp add blender --scope user -e DISABLE_TELEMETRY=true -- uvx mcp-for-blender >/dev/null 2>&1 </dev/null; then
        echo -e "  ${GREEN}✓${NC} Blender MCP (finish with: uvx mcp-for-blender install-addon, then enable it in Blender)"
    else
        echo -e "  ${YELLOW}!${NC} Blender MCP (failed — run: $cmd)"
    fi
}

# Visual skills: 3D explainers (courseware-builder) and rotatable pixel art (ui-ux-sop)
install_visual_skills() {
    install_one_skill Aaryan1524/Visualize visualize
    install_one_skill danielwh2/ply2d sprite-stacking
}

# Design skills routed by ui-ux-sop — each from its own upstream via the skills CLI
install_design_skills() {
    local repo name
    for repo in nextlevelbuilder/ui-ux-pro-max-skill:ui-ux-pro-max Leonxlnx/taste-skill:design-taste-frontend \
                Dammyjay93/interface-design:interface-design pbakaus/impeccable:impeccable \
                emilkowalski/skills:emil-design-eng shadcn-ui/ui:shadcn greensock/gsap-skills:gsap-core \
                heydamir/unslop:unslop Manavarya09/design-extract:extract-design \
                microsoft/playwright-cli:playwright-cli; do
        name="${repo##*:}"; repo="${repo%%:*}"
        if [ -d "$CLAUDE_DIR/skills/$name" ]; then
            echo -e "  ${GREEN}✓${NC} $name (already installed)"
        elif [ $DRY_RUN -eq 1 ]; then
            echo -e "  ${BLUE}would install${NC} $name (npx skills add $repo)"
        elif ! command -v npx >/dev/null 2>&1; then
            echo -e "  ${YELLOW}!${NC} $name (needs Node — run: npx skills add $repo -g -y --agent claude-code)"
        elif npx -y skills add "$repo" -g -y --agent claude-code >/dev/null 2>&1; then
            echo -e "  ${GREEN}✓${NC} $name"
        else
            echo -e "  ${YELLOW}!${NC} $name (install failed — run: npx skills add $repo -g -y --agent claude-code)"
        fi
    done
    install_one_skill mankidev/antialgorithm antialgorithm
    install_one_skill scrolltide/ai-studio-skill scrolltide-ai-studio
    install_one_skill vercel-labs/agent-browser agent-browser
}

# Motion skills used by make-video (film mode) — each from its own upstream, never vendored.
# cinetic, reanimate and Remotion's own skills install through the skills CLI; motionmaxxing
# documents a git clone.
install_motion_skills() {
    local repo name
    for repo in Leonxlnx/cinetic:cinetic NiazMorshed2007/reanimate:reanimate \
                remotion-dev/skills:remotion-best-practices; do
        name="${repo##*:}"; repo="${repo%%:*}"
        if [ -d "$CLAUDE_DIR/skills/$name" ]; then
            echo -e "  ${GREEN}✓${NC} $name (already installed)"
        elif [ $DRY_RUN -eq 1 ]; then
            echo -e "  ${BLUE}would install${NC} $name (npx skills add $repo)"
        elif ! command -v npx >/dev/null 2>&1; then
            echo -e "  ${YELLOW}!${NC} $name (needs Node — run: npx skills add $repo -g -y --agent claude-code)"
        elif npx -y skills add "$repo" -g -y --agent claude-code >/dev/null 2>&1; then
            echo -e "  ${GREEN}✓${NC} $name"
        else
            echo -e "  ${YELLOW}!${NC} $name (install failed — run: npx skills add $repo -g -y --agent claude-code)"
        fi
    done

    name="motionmaxxing"; repo="https://github.com/Tejashmakwana/motionmaxxing"
    if [ -d "$CLAUDE_DIR/skills/$name" ]; then
        echo -e "  ${GREEN}✓${NC} $name (already installed — update with: git -C $CLAUDE_DIR/skills/$name pull)"
    elif [ $DRY_RUN -eq 1 ]; then
        echo -e "  ${BLUE}would install${NC} $name (git clone $repo)"
    elif ! command -v git >/dev/null 2>&1; then
        echo -e "  ${YELLOW}!${NC} $name (needs git — run: git clone $repo $CLAUDE_DIR/skills/$name)"
    elif git clone --depth 1 -q "$repo" "$CLAUDE_DIR/skills/$name" >/dev/null 2>&1; then
        echo -e "  ${GREEN}✓${NC} $name (check its requirements: bash $CLAUDE_DIR/skills/$name/install.sh)"
    else
        echo -e "  ${YELLOW}!${NC} $name (install failed — run: git clone $repo $CLAUDE_DIR/skills/$name)"
    fi

    # The repo also ships captions and two Minecraft skills; only the cartoon short is routed
    install_one_skill fahniazz/claude-shorts-skills cartoon-3d-short

    # Both keep their scripts outside the skill folder, so they install as plugins
    install_one_plugin JDhruv14/line-art-animation line-art-animation line-art-animation-kit
    install_one_plugin kajisho5/ffmpeg-skill ffmpeg-skill ffmpeg-skill

    # Product promos from real screens (about 65 MB)
    install_one_skill Vincentwei1021/video-shotcraft video-shotcraft

    # Sound effects: real recordings placed on the frame, and sounds made in code
    install_one_folder Clipwing/skills skills/real-sfx real-sfx
    install_one_skill Leonxlnx/earshot earshot
    if [ $DRY_RUN -eq 0 ] && ! command -v earshot >/dev/null 2>&1; then
        echo -e "    ${BLUE}earshot needs its command once:${NC} uv tool install \"earshot @ git+https://github.com/Leonxlnx/earshot\""
    fi
}

if [ $COMPANIONS -eq 1 ] && [ -z "$ONLY" ]; then
    echo -e "${BLUE}Companions${NC}"
    install_companions
    install_design_skills
    if [ $MOTION -eq 1 ]; then
        install_motion_skills
    fi
    if [ $VISUAL -eq 1 ]; then
        install_visual_skills
    fi
    if [ $SECURITY -eq 1 ]; then
        install_security_skills
    fi
    if [ $MARKETING -eq 1 ]; then
        install_marketing_plugins
    fi
    if [ $HYPERFRAMES -eq 1 ]; then
        install_hyperframes
    fi
    if [ $BLENDER -eq 1 ]; then
        install_blender_mcp
    fi
    if [ $BUGHUNTER -eq 1 ]; then
        install_one_plugin elementalsouls/Claude-BugHunter claude-bughunter elementalsouls
    fi
    echo ""
fi

if [ -n "$ONLY" ] && [ $TOTAL -eq 0 ]; then
    echo -e "${RED}No skill, agent or command named '$ONLY' found.${NC}"
    exit 1
fi

# Summary
if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}All $INSTALLED/$TOTAL items installed successfully!${NC}"
else
    echo -e "${YELLOW}Installed $INSTALLED/$TOTAL items ($FAILED failed)${NC}"
fi

echo ""
echo -e "Installed to: ${BLUE}$CLAUDE_DIR${NC}/{skills,agents,commands}"
if [ $MIGRATED -gt 0 ]; then
    echo ""
    echo -e "${YELLOW}⚠  Renames detected — update your workflows:${NC}"
    while IFS= read -r line; do
        [[ "$line" =~ ^#.*$ || -z "$line" ]] && continue
        old_name="${line%%:*}"
        new_name="${line#*:}"
        if [ "$new_name" != "removed" ]; then
            echo -e "     ${RED}$old_name${NC} → ${GREEN}$new_name${NC}"
        fi
    done <<< "$MIGRATIONS"
fi

echo ""
echo "Full README:"
if [ "$INSTALL_MODE" = "local" ]; then
    echo "  cat $REPO_DIR/README.md"
else
    echo "  https://github.com/nasrulhazim/claude"
fi
echo ""
echo "You're all set! Skills, agents and commands are now available in Claude Code."
echo ""
