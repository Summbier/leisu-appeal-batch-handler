# Leisu Appeal Batch Handler

Codex plugin package for the `leisu-appeal-batch-handler` skill.

This repository packages:

- `skills/leisu-appeal-batch-handler/SKILL.md`
- rule references under `references/`
- helper scripts under `scripts/`
- offline regression fixtures under `tests/`

## Before Publishing

Review the repository before making it public. This plugin contains business rules and admin workflow automation for Leisu appeal handling. Do not publish private backend data, real appeal records, screenshots, exported workbooks, cookies, tokens, or operational logs.

## Runtime Configuration

The skill uses Chrome for logged-in `admin.leisu.com` admin work. The installing user must already have the required Codex Chrome control capability and a valid Leisu admin account.

Optional environment variables:

```powershell
$env:LEISU_APPEAL_WORKSPACE="C:\path\to\leisu-appeal-workspace"
$env:LEISU_APPEAL_RUN_STATUS_FILE="C:\path\to\.codex-appeal-current-run.json"
$env:LEISU_APPEAL_SAMPLE_LIBRARY_WORKBOOK="C:\path\to\违规内容样本库V2模板.xlsx"
$env:CODEX_BUNDLED_PYTHON_EXECUTABLE="C:\path\to\python.exe"
```

If `LEISU_APPEAL_WORKSPACE` is not set, helper defaults are created under the current user's home directory.

## Install From GitHub

After this repository is pushed to GitHub, another user can install it as a Codex plugin from the GitHub repository URL, or clone it and add it through their Codex plugin installation flow.

## Development

Regenerate rule docs after changing the JSON rulebook:

```powershell
node .\skills\leisu-appeal-batch-handler\scripts\generate_appeal_rule_docs.mjs
```

Run offline regression checks:

```powershell
node .\skills\leisu-appeal-batch-handler\scripts\run_appeal_regression_tests.mjs
```
