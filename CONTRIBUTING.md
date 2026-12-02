# Contributing

Contributions should solve a reproducible developer or research workflow problem and include an example, clear limitations, and tests for executable behavior.

Before opening a change:

1. Read the relevant `SKILL.md` and script.
2. Keep instructions concise and link to supporting material only when needed.
3. Run `python scripts/validate_skills.py`, `python scripts/validate_agents.py`, `python scripts/build_indexes.py --check`, and `python -m unittest discover -s tests -v`.
4. Report which checks ran and which were not run; never claim a result that was not observed.
5. Do not include private datasets, personal information, credentials, or conversation logs.

The repository is distributed under the MIT License. Preserve notices when reusing repository material and check third-party assets separately.
