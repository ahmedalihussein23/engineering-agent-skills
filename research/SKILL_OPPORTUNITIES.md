# Initial opportunity list

Scores are expert judgment on the requested 100-point rubric, not measured demand. Demand evidence is qualitative unless the row says otherwise. A high score means a reasonable first prototype opportunity, not proven product-market fit.

| # | Idea | Problem 20 | Demand 20 | Gap 15 | Build 15 | Utility 15 | Test 10 | Maintain 5 | Total | Evidence / confidence |
|---:|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| 1 | Repository map with bounded file inventory | 17 | 11 | 10 | 14 | 13 | 9 | 4 | 78 | Common agent orientation workflow; demand not quantified |
| 2 | Dataset integrity profiler for CSV | 17 | 12 | 9 | 14 | 14 | 10 | 4 | 80 | Direct fit to reproducible ML preparation; local tests feasible |
| 3 | Release evidence preflight | 16 | 11 | 10 | 13 | 13 | 9 | 4 | 76 | Useful checklist pattern; security scan must stay conservative |
| 4 | AI-generated code claim verifier | 17 | 10 | 8 | 10 | 13 | 7 | 3 | 68 | Need evidence taxonomy and task evaluations first |
| 5 | Scientific paper claim-to-source ledger | 18 | 12 | 9 | 10 | 14 | 7 | 3 | 73 | Research workflow; citation correctness needs real-paper evaluation |
| 6 | Kaggle experiment log generator | 14 | 11 | 8 | 12 | 12 | 8 | 4 | 69 | Relevant to user's Kaggle drafts; competition-specific caveats |
| 7 | Arabic RTL UI audit | 16 | 10 | 8 | 11 | 12 | 8 | 3 | 68 | Meaningful localization niche; broad UI coverage is hard |
| 8 | Solar model unit and equation checker | 16 | 8 | 7 | 10 | 12 | 6 | 3 | 62 | Relevant academic interest; must be grounded in verified equations |
| 9 | Dependency manifest/import mismatch checker | 14 | 10 | 8 | 12 | 11 | 8 | 3 | 66 | Deterministic for selected languages; packaging edge cases |
| 10 | Test gap and test-command evidence report | 16 | 11 | 8 | 12 | 12 | 8 | 3 | 70 | Can report evidence, cannot prove test quality |
| 11 | Prompt-injection boundary review for repo docs | 15 | 10 | 8 | 9 | 11 | 6 | 3 | 62 | Risk relevant; hard to evaluate without curated fixtures |
| 12 | Privacy-safe dataset card starter | 14 | 9 | 8 | 13 | 11 | 8 | 4 | 67 | Repeatable documentation; needs licensing/source checks |
| 13 | Local project handoff summarizer | 13 | 10 | 7 | 12 | 11 | 8 | 3 | 64 | Useful but crowded; privacy constraints are central |
| 14 | API/documentation drift checker | 15 | 10 | 7 | 10 | 11 | 6 | 3 | 62 | Requires network/live docs and source mapping |
| 15 | Reproducible notebook environment audit | 15 | 10 | 8 | 11 | 12 | 7 | 3 | 66 | Strong Kaggle/research fit; platform differences |
| 16 | Safe secrets triage guide | 18 | 13 | 7 | 10 | 14 | 7 | 2 | 71 | High consequence; cannot promise exhaustive detection |
| 17 | Cross-platform skill package validator | 15 | 12 | 8 | 12 | 11 | 8 | 4 | 70 | Standard has validator examples; client support matrix needed |
| 18 | Build/release checklist generator | 14 | 11 | 7 | 13 | 12 | 9 | 4 | 70 | Practical, but overlaps established CI tooling |
| 19 | Research dataset provenance checker | 17 | 9 | 8 | 10 | 13 | 6 | 3 | 66 | Valuable for reproducibility; source metadata often absent |
| 20 | Low-context workflow planner for agents | 15 | 9 | 7 | 10 | 10 | 6 | 3 | 60 | Token savings need instrumentation and comparative baselines |

## First three selected

1. **Dataset integrity profiler** — strongest combination of direct ML/research usefulness and deterministic local tests.
2. **Repository map** — small and safe first step for coding agents; never reads source values by default.
3. **Release evidence preflight** — helps surface missing release basics and obvious secret patterns while clearly stating it cannot certify safety.

No token-efficiency improvement, market demand level, or detection rate is claimed until benchmarked.
