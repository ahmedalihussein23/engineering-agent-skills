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
