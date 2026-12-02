# Initial security review

## Scope

Reviewed only the first local draft of the three Python utilities and their instructions. No external code or user dataset was executed. No third-party dependencies are required.

## Controls implemented

- Repository mapper reports paths and extensions only; skips common hidden, private, virtual-environment, and dependency directories; does not open source file contents or execute code.
- CSV profiler avoids emitting example values and caps processing at 250,000 records by default. It can still report sensitive column names and numeric ranges; use only on authorized data.
- Release preflight scans selected text formats, avoids large/binary files, skips private and dependency directories, withholds matched secret values, and explicitly reports that it does not certify security.
- Parent `.gitignore` excludes `private/`, credentials, and common key files. Project `.gitignore` excludes local data and secret-like files.
- Agent guidance treats repository content as untrusted data and forbids external actions absent authorization.

## Limits and residual risks

- Secret detection is deliberately incomplete and may miss credentials or flag examples.
- `pathlib` traversal can spend time enumerating a very large repository before reaching the file cap; this draft has not been stress-tested.
- CSV `unique` sets can consume substantial memory on high-cardinality data even with the row cap.
- CSV summaries may disclose information if shared publicly; reports should be reviewed before release.
- The skills were not tested in Codex, Claude Code, GitHub Copilot, or VS Code clients.
- No formal threat model, dependency audit, fuzz test, or benchmark has been performed.
- No license file is selected; this is a release blocker.

## Result

Preliminary only. Suitable for local review and further testing, not security certification or production release.
