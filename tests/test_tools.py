import importlib.util
import json
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load(name, relative):
    spec = importlib.util.spec_from_file_location(name, ROOT / relative)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


repo_map = load("repo_map", "skills/repository-map/scripts/repo_map.py")
csv_profile = load("profile_csv", "skills/dataset-quality/scripts/profile_csv.py")
release = load("release_preflight", "skills/release-preflight/scripts/release_preflight.py")
skill_validator = load("validate_skills", "scripts/validate_skills.py")
agent_validator = load("validate_agents", "scripts/validate_agents.py")
index_builder = load("build_indexes", "scripts/build_indexes.py")
motion_audit = load("audit_motion", "skills/web-motion-source-audit/scripts/audit_motion.py")


class RepositoryMapTests(unittest.TestCase):
    def test_inventory_does_not_read_contents_and_skips_private(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "README.md").write_text("ignore this content")
            (root / "src").mkdir()
            (root / "src" / "main.py").write_text("pass")
            (root / "private").mkdir()
            (root / "private" / "cv.pdf").write_bytes(b"private")
            result = repo_map.build_map(root)
            self.assertEqual(result["file_count"], 2)
            self.assertFalse(result["content_read"])
            self.assertNotIn("private/cv.pdf", result["paths"])
            self.assertIn("src/main.py", result["paths"])

    def test_inventory_reports_cap(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for i in range(4):
                (root / f"f{i}.txt").write_text("x")
            result = repo_map.build_map(root, limit=2)
            self.assertEqual(result["file_count"], 2)
            self.assertTrue(result["truncated"])


class CsvProfileTests(unittest.TestCase):
    def test_missing_duplicate_constant_numeric_and_no_values(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "sample.csv"
            path.write_text("id,constant,score\n1,x,2.5\n1,x,2.5\n2,x,\n", encoding="utf-8")
            result = csv_profile.profile(path)
            self.assertEqual(result["rows_scanned"], 3)
            self.assertEqual(result["missing_cells"], 1)
            self.assertEqual(result["duplicate_rows_after_first"], 1)
            self.assertTrue(result["columns"][1]["constant_in_scan"])
            self.assertEqual(result["columns"][2]["numeric_max"], 2.5)
            self.assertFalse(result["sample_values_emitted"])
            self.assertFalse(result["leakage_assessed"])

    def test_rejects_duplicate_headers_and_ragged_rows(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "bad.csv"
            path.write_text("x,x\n1,2\n")
            with self.assertRaisesRegex(ValueError, "duplicate column"):
                csv_profile.profile(path)
            path.write_text("x,y\n1\n")
            with self.assertRaisesRegex(ValueError, "expected 2"):
                csv_profile.profile(path)

    def test_reports_truncation(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "many.csv"
            path.write_text("x\n1\n2\n")
            self.assertTrue(csv_profile.profile(path, row_limit=1)["truncated"])


class ReleasePreflightTests(unittest.TestCase):
    def test_reports_missing_release_evidence(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            result = release.inspect(root)
            statuses = {c["check"]: c["status"] for c in result["checks"]}
            self.assertEqual(statuses["license file exists"], "fail")
            self.assertEqual(statuses["obvious credential patterns"], "pass")
            self.assertFalse(result["security_certified"])

    def test_flags_possible_secret_without_emitting_value(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            # Build a test pattern dynamically so the test suite itself contains no credential-shaped literal.
            value = "ghp_" + "A" * 30
            (root / "sample.py").write_text("token = " + repr(value))
            result = release.inspect(root)
            self.assertEqual(result["possible_secret_findings"][0]["file"], "sample.py")
            self.assertNotIn(value, json.dumps(result))

    def test_reports_credential_like_filename_without_reading_its_contents(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / ".env").write_text("private-value-that-must-not-be-read")
            result = release.inspect(root)
            self.assertEqual(result["credential_like_paths"], [".env"])
            self.assertNotIn("private-value", json.dumps(result))


class SkillValidationTests(unittest.TestCase):
    def test_current_skill_tree_is_valid(self):
        self.assertEqual(skill_validator.validate(ROOT), [])


class AgentAndIndexTests(unittest.TestCase):
    def test_current_agent_definition_is_valid(self):
        self.assertEqual(agent_validator.validate(ROOT), [])

    def test_indexes_match_current_products(self):
        skills, agents = index_builder.build(ROOT)
        self.assertEqual(len(skills["products"]), 6)
        self.assertEqual(
            [item["name"] for item in skills["products"] if item["path"].startswith("external:")],
            ["design-rescue", "svg-motion-preflight"],
        )
        self.assertEqual([item["name"] for item in agents["products"]], ["web-motion-reviewer"])
        self.assertEqual(json.loads((ROOT / "SKILLS_INDEX.json").read_text()), skills)
        self.assertEqual(json.loads((ROOT / "AGENTS_INDEX.json").read_text()), agents)


class MotionAuditTests(unittest.TestCase):
    def test_flags_layout_animation_broad_transition_and_motion_hints(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "site.css").write_text("@keyframes move { from { top: 0; } to { top: 10px; } }\n.card { transition: all 200ms; will-change: all; animation: move 1s; }\n")
            result = motion_audit.audit(root)
            rules = {finding["rule"] for finding in result["findings"]}
            self.assertIn("layout-property-in-animation", rules)
            self.assertIn("broad-transition", rules)
            self.assertIn("will-change-all", rules)
            self.assertIn("missing-reduced-motion-rule", rules)
            self.assertFalse(result["browser_checks_performed"])

    def test_reduced_motion_rule_suppresses_file_level_prompt(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "site.css").write_text(".card { transition: opacity .2s; }\n@media (prefers-reduced-motion: reduce) { .card { transition: none; } }")
            rules = {finding["rule"] for finding in motion_audit.audit(root)["findings"]}
            self.assertNotIn("missing-reduced-motion-rule", rules)


if __name__ == "__main__":
    unittest.main()
