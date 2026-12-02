#!/usr/bin/env python3
"""Generate deterministic machine-readable indexes for skills and custom agents."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC_SKILLS = {
    "repository-map": ("repository-map-skill", "npx skills add ahmedalihussein23/repository-map-skill --skill repository-map --agent codex --copy --yes"),
    "dataset-quality": ("dataset-quality-skill", "npx skills add ahmedalihussein23/dataset-quality-skill --skill dataset-quality --agent codex --copy --yes"),
    "release-preflight": ("release-preflight-skill", "npx skills add ahmedalihussein23/release-preflight-skill --skill release-preflight --agent codex --copy --yes"),
    "web-motion-source-audit": ("web-motion-source-audit-skill", "npx skills add ahmedalihussein23/web-motion-source-audit-skill --skill web-motion-source-audit --agent codex --copy --yes"),
}
PUBLIC_AGENT = "https://github.com/ahmedalihussein23/web-motion-reviewer-agent"


def simple_frontmatter(text: str) -> dict[str, str]:
    parts = text.split("---", 2)
    if len(parts) != 3 or parts[0].strip():
        raise ValueError("missing frontmatter")
    result = {}
    for line in parts[1].splitlines():
        if ":" in line:
            key, value = line.split(":", 1)
            result[key.strip()] = value.strip().strip("\"'")
    return result


def build(root: Path = ROOT) -> tuple[dict, dict]:
    skills = []
    for manifest in sorted((root / "skills").glob("*/SKILL.md")):
        meta = simple_frontmatter(manifest.read_text(encoding="utf-8"))
        name = meta.get("name", "")
        item = {"name": name, "description": meta.get("description", ""), "path": manifest.parent.relative_to(root).as_posix(), "status": "public prototype"}
        if name in PUBLIC_SKILLS:
            repository, command = PUBLIC_SKILLS[name]
            item["repository"] = f"https://github.com/ahmedalihussein23/{repository}"
            item["install_command"] = command
            item["verification"] = "local tests and public Agent Skills CLI install passed; client runtime untested"
        skills.append(item)
    agents = []
    for manifest in sorted((root / ".github" / "agents").glob("*.agent.md")):
        meta = simple_frontmatter(manifest.read_text(encoding="utf-8"))
        item = {"name": meta.get("name", ""), "description": meta.get("description", ""), "path": manifest.relative_to(root).as_posix(), "target": meta.get("target", ""), "tools": meta.get("tools", "")}
        if item["name"] == "web-motion-reviewer":
            item["repository"] = PUBLIC_AGENT
            item["status"] = "public; format checks passed; target runtimes untested"
        agents.append(item)
    return ({"schema_version": 1, "products": skills}, {"schema_version": 1, "products": agents})


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true", help="fail if checked-in indexes are stale")
    args = parser.parse_args()
    outputs = ((ROOT / "SKILLS_INDEX.json", build(ROOT)[0]), (ROOT / "AGENTS_INDEX.json", build(ROOT)[1]))
    stale = False
    for path, data in outputs:
        rendered = json.dumps(data, indent=2, ensure_ascii=False) + "\n"
        if args.check:
            if not path.is_file() or path.read_text(encoding="utf-8") != rendered:
                print(f"stale index: {path.relative_to(ROOT)}")
                stale = True
        else:
            path.write_text(rendered, encoding="utf-8")
            print(f"updated {path.relative_to(ROOT)}")
    return 1 if stale else 0


if __name__ == "__main__":
    raise SystemExit(main())

