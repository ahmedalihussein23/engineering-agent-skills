# Focused market scan — Agent Skills and developer workflow tools

Date: 2026-12-02

## Scope and method

This is a small qualitative scan of official project documentation and public examples, not a statistical market study. It checks how current skill repositories package workflow instructions and what safety/validation expectations are documented. No issue-volume counts, download estimates, star comparisons, or user-demand statistics were collected, so no adoption claims are made.

## Findings

1. **A portable skill is primarily a folder with `SKILL.md` metadata and instructions.** The open specification describes `name` and `description` as required and allows optional scripts, references, and assets. It uses progressive disclosure so short metadata supports discovery before full instructions load. This supports keeping each skill's trigger text concise and scripts independently runnable. Sources: [Agent Skills project](https://github.com/agentskills/agentskills), [specification](https://agentskills.io/specification), and [OpenAI skill-building guide](https://developers.openai.com/plugins/build/skills).

2. **Official skill collections are examples, not proof of universal compatibility.** [Anthropic's repository](https://github.com/anthropics/skills) says its skills demonstrate Claude workflows and points to the open specification; [Microsoft's documentation](https://learn.microsoft.com/en-us/agent-framework/agents/skills) describes file-based and runtime-specific implementations. We should claim file-format alignment only until each target client is tested.

3. **Executable skill resources need security review.** Microsoft advises treating skills like third-party code and verifying that scripts do what their instructions claim. This draft therefore avoids executing scanned repositories, omits reading dataset values in reports, and labels the release scan as a limited aid rather than a guarantee.

4. **A useful differentiator must be measurable.** The proposed scripts create reproducible, bounded outputs (file inventory, CSV integrity summary, release evidence checklist), but no comparative benchmarks exist yet. Token savings, defect detection rates, and client compatibility remain unmeasured.

## Competitive snapshot

| Public project | What its own documentation shows | Implication for this draft |
|---|---|---|
| `agentskills/agentskills` | Maintains the open format and describes metadata-first, on-demand skill loading | Follow the minimal interoperable folder pattern; avoid claiming ownership of the standard |
| `openai/skills` | Provides implementation guidance and a quick validator for skill metadata | Include a small local metadata validator; do not copy their skill content |
| `anthropics/skills` | Publishes diverse Claude-oriented examples and points to the standard | Keep our examples original and explicitly mark clients untested |
| Microsoft Agent Skills documentation | Describes compatibility patterns and warns about scripts/injected instructions | Keep scripts non-networked and limit file access; document remaining manual review |

This snapshot uses the projects' public documentation. It does not audit every repository file, license, issue, or release history.

## Sources reviewed

- https://github.com/agentskills/agentskills
- https://agentskills.io/specification
- https://developers.openai.com/plugins/build/skills
- https://github.com/openai/skills
- https://github.com/anthropics/skills
- https://learn.microsoft.com/en-us/agent-framework/agents/skills

## Evidence gaps

- No direct interviews or community survey were performed.
- Public issue/discussion demand was not counted or sampled systematically.
- No competitor execution benchmark was run.
- No validation has been performed on large or sensitive production repositories/datasets.
- Repository creation and publishing are separate from the public documentation scan; no write-side competitor testing was performed.
