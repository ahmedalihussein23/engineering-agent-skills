# Competitor analysis — initial scan

This is an initial documentation-level comparison based on public official project pages checked 2026-12-02. It does not claim exhaustive market coverage or measured superiority.

| Project | Published approach | Observed strength | Gap addressed by our draft | Boundary |
|---|---|---|---|---|
| Agent Skills specification (`agentskills/agentskills`) | Portable directory with `SKILL.md`, required `name`/`description`, optional resources and progressive disclosure | Small, agent-neutral packaging format | Our scripts add runnable, bounded checks for common engineering/research tasks | We build on and do not own the format |
| OpenAI `skills` repository | Curated/system skills and creator/validation guidance | Mature examples and a validation workflow | Our validator is intentionally small for this repository's three skills | We do not reuse their code or claim equivalence |
| Anthropic `skills` repository | Demonstration and production-oriented skills for Claude; points to open standard | Broad workflow examples and clear usage guidance | Our skills focus on deterministic inspection and explicit non-claims | Claude client execution remains untested |
| Microsoft Agent Skills docs/repository | Format guidance, runtime integration, progressive disclosure and security considerations | Documents both package shape and integration/safety concerns | Scripts avoid running discovered repo code and suppress CSV row examples | Their runtime and integration behavior is not replicated here |

## Evaluation criteria for a future comparison

- Whether the script executes successfully on supported Python versions.
- Whether each skill's output is bounded, reproducible, and privacy-conscious.
- False-positive and false-negative behavior on a reviewed fixture set.
- Whether a target client discovers and follows the skill correctly.
- Time/tool-call/token measurements only when the platform exposes reliable instrumentation.

No comparative benchmark has been run. Public repository popularity metrics were not used as a quality proxy.

## Frontend and motion focus — 2026-12-02 snapshot

A small GitHub metadata snapshot covering the 13 requested repositories is stored in [`COMPETITOR_SNAPSHOT_2026-12-02.json`](COMPETITOR_SNAPSHOT_2026-12-02.json). Its totals are point-in-time; GitHub stars are not skill install counts, and the API's open-issues total may include pull requests. Several design and anti-slop skills already have large public audiences, while official and community collections are active. That makes a broad “premium UI” or generic motion-auditor clone a weak first release.

The current opportunity is narrower: provide a review workflow that makes evidence boundaries explicit—source-code findings versus rendered-browser observations—and prioritizes lifecycle cleanup, reduced motion, keyboard/touch interaction, and expensive animation patterns. This repository adds a read-only GitHub Copilot agent definition for that task, plus local structural validation. It does not claim that the agent has been run in Copilot or that its findings are better than existing tools.

The Agent Skills format requires a `SKILL.md` with frontmatter fields such as `name` and `description`; keep each capability independently installable and instructions concise. See the [format specification](https://agentskills.io/specification). GitHub Copilot's custom agents are configured separately with markdown files in `.github/agents/`; see [GitHub's custom agent configuration docs](https://docs.github.com/en/copilot/reference/custom-agents-configuration). Skills.sh shows aggregated installation telemetry separately from repository stars, so those metrics must not be conflated; see its [FAQ](https://skills.sh/docs/faq).

### Decision

- **Proceed:** source-only web motion review agent, narrowly scoped to concrete accessibility, lifecycle, responsiveness, and performance risks.
- **Prototype added:** a deterministic CSS source scanner for four narrowly defined patterns. Its output is a review prompt, not a defect verdict; it has fixture tests but has not been compared against competing tools or validated against browser rendering.
- **Defer:** generic Three.js/GSAP skill bundles and anti-slop redesign skills until a distinct feature gap, install evidence, and runnable evaluation case are identified.
- **Do not claim:** market leadership, client compatibility, token savings, superior quality, or demand measured by stars alone.

## 2026-12-03 — SVG Motion Preflight

### Demand signal

The skills.sh page for `iart-ai/web-animation-skills/svg-animation` showed 5.8K installs and 121 GitHub stars at review time (2026-12-03). These are separate listing metrics; this signals interest in SVG animation techniques, not demand for a static checker. The skill teaches SVG motion patterns rather than asset preflight.

### Direct comparison

`edilec/svg-semantic-layout-auditor` is the closest direct competitor found. Its README describes a dependency-free Node.js CLI with structural limits, direct `<title>`/`<desc>` and `aria-labelledby` checks, dimension/reference/security checks, and estimated text-layout checks. It is more comprehensive for general SVG auditing and should be preferred when those broader checks are needed.

`svg-motion-preflight-skill` is intentionally narrower: it is an installable Agent Skill plus a Python-standard-library CLI focused on standalone animated SVG integration, including CSS/SMIL motion cues, indefinite loops, and accessibility/reduced-motion source indicators. Its practical differentiator is a no-Node Python/Codex workflow; it is not claimed to outperform the broader auditor. It passed 24 unit tests, GitHub Actions, a public `npx skills add` installation, and execution of the copied CLI.

### Evidence

- skills.sh listing: https://www.skills.sh/iart-ai/web-animation-skills/svg-animation
- Direct competitor: https://github.com/edilec/svg-semantic-layout-auditor
- Official CLI docs: https://github.com/vercel-labs/skills/blob/main/docs/commands.md
- Published product: https://github.com/ahmedalihussein23/svg-motion-preflight-skill
