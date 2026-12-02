# Engineering Agent Skills

Small, inspectable workflows for coding and research agents. This is an individual open-source project by Ahmed Ali Hussein Al-Janabi, a Computer Engineering undergraduate at Dijlah University. It is not a company, university lab, or formal research group.

Browse the current, searchable catalog: https://ahmedalihussein23.github.io/engineering-agent-skills/\n\nCurrent verified portfolio count and checks: [STATE.json](STATE.json). Recent candidate review: [opportunity review](research/OPPORTUNITY_REVIEW_2026-12-02.md).\n
## Skills

| Skill | Purpose | Independent repository | Status |
|---|---|---|---|
| [repository-map](skills/repository-map/) | Produce a bounded file inventory without reading source contents or executing project code | [Standalone repository](https://github.com/ahmedalihussein23/repository-map-skill) | Prototype; tests and public CLI install verified |
| [dataset-quality](skills/dataset-quality/) | Summarize CSV schema and common integrity issues without printing row values | [Standalone repository](https://github.com/ahmedalihussein23/dataset-quality-skill) | Prototype; tests and public CLI install verified |
| [release-preflight](skills/release-preflight/) | Check basic release evidence and scan for a small set of obvious secret patterns | [Standalone repository](https://github.com/ahmedalihussein23/release-preflight-skill) | Prototype; tests and public CLI install verified |
| [web-motion-source-audit](skills/web-motion-source-audit/) | Scan CSS for a few motion patterns that merit human review | [Standalone repository](https://github.com/ahmedalihussein23/web-motion-source-audit-skill) | Prototype; tests and public CLI install verified |

These are review aids, not production guarantees. Read the skill instructions and scripts before use. The CSV profiler does not detect target leakage. The release scan can miss secrets and produce false positives; a clean report does not certify a repository as safe.

## Agent definition

[web-motion-reviewer](https://github.com/ahmedalihussein23/web-motion-reviewer-agent) is a read-only reviewer definition for frontend motion and interaction code. It includes Claude Code, Codex, and GitHub Copilot configuration files. File structure was checked; target runtimes were not executed.

## Requirements and use

The scripts use only the Python standard library. Python 3.9 or newer is recommended.

Run from the repository root:

```bash
python -m unittest discover -s tests -v
python scripts/validate_skills.py
python skills/repository-map/scripts/repo_map.py --root .
python skills/dataset-quality/scripts/profile_csv.py path/to/data.csv
python skills/release-preflight/scripts/release_preflight.py .
python skills/web-motion-source-audit/scripts/audit_motion.py path/to/css
```

Install the skill collection with the Agent Skills CLI:

```bash
npx skills add ahmedalihussein23/engineering-agent-skills
```

See each skill's `SKILL.md` for supported arguments, safe-use notes, and limitations.

## Compatibility and evaluation

The skill folders follow the open Agent Skills metadata and directory pattern. Public GitHub installs through the Agent Skills CLI were verified for Codex file placement; individual target runtimes have not been exercised. No performance, token-saving, or comparative benchmark results are claimed.

Functional checks are documented in [`research/SKILL_TEST_RESULTS.md`](research/SKILL_TEST_RESULTS.md). Standalone project links and install commands are maintained in [`SKILLS_INDEX.json`](SKILLS_INDEX.json) and the searchable project catalog above.

The central repository also includes a read-only GitHub Copilot custom agent definition in `.github/agents/`. Its format was checked, but it has not been run in Copilot.

## Contributing and security

See [`CONTRIBUTING.md`](CONTRIBUTING.md) and [`SECURITY.md`](SECURITY.md). Do not submit credentials, private datasets, conversation logs, or personal documents.

## License

Released under the [MIT License](LICENSE).

## Maintainer

Ahmed Ali Hussein Al-Janabi — Computer Engineering undergraduate, Dijlah University (expected graduation 2027).

- GitHub: <https://github.com/ahmedalihussein23>
- Kaggle: <https://www.kaggle.com/ahmedalihusseinx>
- LinkedIn: <https://www.linkedin.com/in/ahmed-ali-hussein-al-janabi-b6b057334/>
