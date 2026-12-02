#!/usr/bin/env python3
"""Validate GitHub Copilot custom-agent markdown definitions in this repository."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
NAME = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def validate(root: Path = ROOT) -> list[str]:
    errors: list[str] = []
    folder = root / ".github" / "agents"
    if not folder.exists():
        return []
    for path in sorted(folder.glob("*.agent.md")):
        text = path.read_text(encoding="utf-8")
        parts = text.split("---", 2)
        if len(parts) != 3 or parts[0].strip():
            errors.append(f"{path.name}: expected YAML frontmatter between --- markers")
            continue
        fields = {}
        for line in parts[1].splitlines():
            if not line.strip():
                continue
            if ":" not in line:
                errors.append(f"{path.name}: malformed frontmatter line")
                continue
            key, value = line.split(":", 1)
            fields[key.strip()] = value.strip().strip("\"'")
        expected = path.name.removesuffix(".agent.md")
        if not NAME.fullmatch(fields.get("name", "")) or fields.get("name") != expected:
            errors.append(f"{path.name}: name must be a lowercase slug matching the filename")
        if not fields.get("description"):
            errors.append(f"{path.name}: description is required")
        if fields.get("target") != "github-copilot":
            errors.append(f"{path.name}: target must be github-copilot")
        if not fields.get("tools"):
            errors.append(f"{path.name}: tools field is required")
        body = parts[2].strip()
        if not body:
            errors.append(f"{path.name}: body is empty")
        if len(body) > 30000:
            errors.append(f"{path.name}: body exceeds 30000 characters")
    return errors


if __name__ == "__main__":
    problems = validate()
    if problems:
        print("Agent validation failed:")
        print("\n".join(f"- {problem}" for problem in problems))
        sys.exit(1)
    print("GitHub Copilot agent metadata checks passed.")
