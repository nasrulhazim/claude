# Companions

Upstream tools are installed alongside the toolkit because several skills and agents
assume them. None is vendored — each is installed through its own mechanism so it stays
current and keeps its own licence. Skip all of them with `--no-companions`.

| Companion | What it does | Installed via |
|---|---|---|
| [graphify](https://github.com/Graphify-Labs/graphify) | Turns a codebase into a queryable knowledge graph — structural questions answered in seconds instead of a grep sweep | `uv tool install graphifyy` then `graphify install --platform claude` |
| [ponytail](https://github.com/dietrichgebert/ponytail) | Minimalism ladder applied to every response — skip it, reuse, stdlib, native, existing dep, one line, minimum that works | `/plugin marketplace add DietrichGebert/ponytail` then `/plugin install ponytail@ponytail` |
| Motion skills | The film skills `make-video` (film mode) routes to, plus Remotion's own [agent skills](https://github.com/remotion-dev/skills) (`remotion-best-practices`): [cinetic](https://github.com/Leonxlnx/cinetic) (MIT; renders with Remotion, which has its own licence), [reanimate](https://github.com/NiazMorshed2007/reanimate) (MIT) and [motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) (Apache-2.0; uses GSAP under its own licence). Found via [Artem Novitckii's reel](https://www.facebook.com/reel/1150001121169234). Plus [cartoon-3d-short](https://github.com/fahniazz/claude-shorts-skills) (MIT) for vertical cartoon stories, via [Andi Xiong's reel](https://www.facebook.com/reel/1175125295479455). Plus [line-art-animation](https://github.com/JDhruv14/line-art-animation) (MIT) for moving ink drawings and [ffmpeg-skill](https://github.com/kajisho5/ffmpeg-skill) (MIT) for editing footage, via [Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503). Plus [video-shotcraft](https://github.com/Vincentwei1021/video-shotcraft) (Apache-2.0) for product promos from real screens, via [Marktalksai's reel](https://www.facebook.com/reel/1448512913551137). Sound effects: [real-sfx](https://github.com/Clipwing/skills) (MIT scripts, CC0 sounds) and [earshot](https://github.com/Leonxlnx/earshot) (MIT), via [Thomas Smith's reel](https://www.facebook.com/reel/28813916061610901) | cinetic and reanimate: `npx skills add <repo> -g -y --agent claude-code`; motionmaxxing: `git clone` into `~/.claude/skills/motionmaxxing` as its README says; line-art-animation and ffmpeg-skill: Claude Code plugins; real-sfx: folder copy, because the skills CLI cannot read its header; earshot also needs its command, `uv tool install "earshot @ git+https://github.com/Leonxlnx/earshot"`. Skip with `--no-motion` |
| Design skills | The skills `ui-ux-sop` routes to: [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill), [taste-skill](https://github.com/Leonxlnx/taste-skill), [interface-design](https://github.com/Dammyjay93/interface-design), [impeccable](https://github.com/pbakaus/impeccable), [emilkowalski/skills](https://github.com/emilkowalski/skills), [shadcn](https://github.com/shadcn-ui/ui), [unslop](https://github.com/heydamir/unslop) (CC-BY-4.0), [design-extract](https://github.com/Manavarya09/design-extract), [playwright-cli](https://github.com/microsoft/playwright-cli). These three found via [Chase AI's reel](https://www.facebook.com/reel/1646972863639764). Plus [antialgorithm](https://github.com/mankidev/antialgorithm) (MIT) and [scrolltide-ai-studio](https://github.com/scrolltide/ai-studio-skill) (MIT; its library builds may not be redistributed), via [Andi Xiong's reel](https://www.facebook.com/reel/1175125295479455). Plus [agent-browser](https://github.com/vercel-labs/agent-browser) (Apache-2.0), via [Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503). Plus the eight official [GSAP skills](https://github.com/greensock/gsap-skills) (MIT), via [Marktalksai's reel](https://www.facebook.com/reel/1448512913551137) | `npx skills add <repo> -g -y --agent claude-code` (needs Node; skipped with a hint otherwise) |
| Visual skills | [visualize](https://github.com/Aaryan1524/Visualize) (MIT): interactive 3D explainers in one offline HTML file. [sprite-stacking](https://github.com/danielwh2/ply2d) (MIT): rotatable pixel art. Both via [Andi Xiong's reel](https://www.facebook.com/reel/1175125295479455) | `npx skills add <repo> --skill <name> -g -y --agent claude-code`. `visualize` is about 140 MB and needs `npm install` in its folder once. Skip with `--no-visual` |
| Security skill | [security-audit](https://github.com/cloudflare/security-audit-skill) (MIT), Cloudflare's whole-codebase audit. Via [Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503) | `npx skills add cloudflare/security-audit-skill --skill security-audit -g -y --agent claude-code`. Skip with `--no-security` |
| Marketing plugins | [claude-seo](https://github.com/AgriciDaniel/claude-seo) (MIT): 30 SEO skills and 20 agents; adds hooks that run on file reads and edits. [instagram-agent](https://github.com/Jakeschincariol/instagram-agent-skill) (MIT): 13 Instagram skills. Both via [Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503). [youtube-agent](https://github.com/Jakeschincariol/youtube-agent-skill) (MIT): 11 YouTube skills with six local Python tools, via [Ash and Claude's reel](https://www.facebook.com/reel/2491761331563989) | Claude Code plugins. Skip with `--no-marketing` |
| Opt-in | [HyperFrames](https://github.com/heygen-com/hyperframes) (Apache-2.0): HTML-to-video engine; Remotion stays the default. [Claude-BugHunter](https://github.com/elementalsouls/Claude-BugHunter) (MIT; content CC-BY-4.0): 87 offensive-security skills, for systems you own or may test. Both via [Charles J Dove's reel](https://www.facebook.com/reel/1177783848268503). [MCP for Blender](https://github.com/ahujasid/mcp-for-blender) (GPL-3.0): 3D scenes in your own Blender, connected with its usage data off, via [Marktalksai's reel](https://www.facebook.com/reel/1448512913551137) | Not installed by default. Add `--with-hyperframes`, `--with-bughunter` or `--with-blender` |

The same reel also names [T3 Code](https://github.com/pingdotgg/t3code) (MIT). It is an app that controls Claude Code and other
agents from desktop or phone, not a skill, so nothing here installs it: `brew install --cask t3-code`.
Its tenth entry, [claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts), installs under the same name
as `cartoon-3d-short` above, so the toolkit keeps one.

[Openverse](https://openverse.org), named in Thomas Smith's reel, is a web service. `make-video` calls its API when a film needs a
licensed recording, so there is nothing to install.

**Where they are wired in:**

| Companion | Skills | Agents |
|---|---|---|
| graphify | `repo-research`, `project-ddd`, `debugging` | `software-architect`, `fleet-auditor` |
| ponytail | `design-patterns`, `php-best-practices`, `performance-tuning` | `code-reviewer`, `laravel-developer`, `typescript-developer`, `go-developer`, `python-developer` |
| Design skills | `ui-ux-sop`, `product-blueprint` | `ui-designer`, `qa-engineer` (agent-browser) |
| Motion skills | `make-video`, `ui-ux-sop` (line-art-animation) | — |
| Visual skills | `courseware-builder`, `ui-ux-sop` | `courseware-developer` |
| Security skill | `security-hardening` | `security-analyst` |
| Marketing plugins | `market-product`, `make-video` (youtube-agent) | — |
| Opt-in | `make-video` (HyperFrames, Blender) | `penetration-tester` (BugHunter) |

All of them are accelerators, not prerequisites — every skill falls back to its normal approach when
the companion is absent, and the installer reports a skip rather than failing.
