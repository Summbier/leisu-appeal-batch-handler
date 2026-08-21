---
name: leisu-appeal-batch-handler
description: Leisu admin appeal-record classification and batch handling workflow for admin.leisu.com appealList. Use when asked to process, classify, optimize, audit, or batch-submit Leisu "申诉记录"/封禁申诉 records, including the nine user categories, one-device-many-users track checks, category-9 ban/content evidence checks, read-only subagent classification, and single-agent final submission.
---

# Leisu Appeal Batch Handler

Use this skill to classify and batch-handle Leisu admin appeal records quickly while keeping final submission under one agent's control.

## Required Skills

Use `chrome:control-chrome` for live admin work. Read that skill before browser actions.

Read `references/appeal_rules.md` before classifying or submitting appeals. It contains the category definitions, judgment standards, and exact handling outcomes.
Treat `references/appeal_rules.json` as the machine-readable rulebook for action keys, category metadata, and regression coverage. When category rules or handling actions change, update the JSON rulebook first, regenerate `references/appeal_rules.generated.md` with `node scripts/generate_appeal_rule_docs.mjs`, then synchronize the human-readable rule docs.

Use `scripts/appeal_workflow_helpers.mjs` when useful for repeatable page extraction, grouping, ID verification, and prompt building.
Prefer its exported batch helpers for live submission: stable left-fixed table selectors, segmented scroll selection, visible-dialog ID verification, dialog configuration, and post-submit disappearance checks are already centralized there.
Use `loadAppealRulebook()`, `validateAppealRulebook()`, and `diffRulebookActionsAgainstHelper()` to catch rule/action drift before live processing when rules have recently changed.

Project-facing rule documentation should live under the installing user's configured workspace, normally `${LEISU_APPEAL_WORKSPACE}/docs/leisu-appeal-handling-rules.md`. Whenever the user adds a new appeal user category or changes an existing category rule, update that project document and `references/appeal_rules.md` in the same turn.
After any rule/helper change that can affect classification, run the offline regression suite with `node scripts/run_appeal_regression_tests.mjs`. Add or update anonymized fixtures in `tests/appeal_regression_cases.json` for every new category, action key, manual-review guard, and category-9 branch.
Content-regression examples should live at `${LEISU_APPEAL_SAMPLE_LIBRARY_WORKBOOK}` or under `${LEISU_APPEAL_WORKSPACE}/outputs/appeal-content-sample-library-v2/违规内容样本库V2模板.xlsx`. When content classifications, manual-review guards, image-evidence patterns, or the category-9 sample backfill schema change, keep that workbook and the user-category manual workbook in sync with this skill and the project docs. Category 9 sample rows, including manual-review and unsubmitted rows, stay in the same workbook/sheet and are distinguished by `样本状态`; write them with the workbook-safe helper (`buildCategory9SampleBackfillRecord()` + `appendCategory9SampleLibraryWorkbook()`), and if the sample or maintenance tab is missing, let the helper create it instead of resaving with openpyxl, which can drop drawings/media.

## Core Architecture

1. Main agent owns Chrome, page state, selection state, and every submit action.
2. Main agent chooses the smallest page size that covers the current unprocessed total from `15/50/100/300/500条/页`; for example, `49` rows should use `50条/页`. Use `300条/页` only when it is the best fit or when smaller options cannot cover the current total.
3. Main agent extracts a read-only table snapshot into structured records.
4. Main agent classifies categories 1-6 from the table snapshot only.
5. Main agent screens categories 7-9 from the table snapshot, then gathers the extra evidence each category needs through read-only UI/API actions.
6. Subagents may classify independent JSON evidence batches only. They must not open Chrome, click UI, mutate state, or submit forms. For categories 1-6, skip subagents by default unless there are conflicts, unusually large candidate sets, or the user explicitly asks for a second read-only review. For categories 7-9, use subagents only after the main agent has prepared JSON evidence bundles.
7. Main agent merges subagent outputs, resolves conflicts locally, then submits batches by category.
8. Main agent verifies each submitted appeal ID disappeared from the current unprocessed list and reports a receipt.
9. Rule maintenance starts from the JSON rulebook and must be backed by offline regression cases before live submission.

## Optimized Workflow

### 1. Read-only extraction

Extract all visible appeal rows first. Capture at minimum:

- `appealId`
- user nickname and full user-cell text
- level
- ban marker text and color when available
- black-list marker and paid/fee marker when available
- violation speech text when visible
- ban time
- ban remark
- appeal reason
- current handling status

Prefer structured DOM reads over screenshots. Do not submit or open processing modals during this stage.
Use `prepareAppealListForProcessing(tab, page)` as the default entry point when starting a run. It reads the page total, switches to the smallest covering page size, then calls `readCurrentUnprocessedAppeals(tab, page)`.
Use `readCurrentUnprocessedAppeals(tab, page)` when you only need a fresh DOM rescan. The current page DOM is the only trusted scope for unprocessed appeal IDs and category classification. The appeal-list API may supplement UID/read-only evidence only after rows are matched back to DOM appeal IDs. If the API total is clearly different, record it as `dom-matched-only`; do not use API rows as a candidate source or submission scope.

### 2. Fast table-only classification

Classify categories 1-6 directly from the table snapshot:

- no ban marker
- long-ban published contact info
- account cancellation
- short-ban pink marker
- blacklist marker
- fee/co-buy marker or co-buy ban remark

These categories do not require opening the user panel unless data is ambiguous.
Use `classifyRowsForAutoSubmit()` for mutually exclusive action groups. Use `shouldUseSubagentForTableOnlyReview()` to decide whether a read-only subagent review is worth the extra time.

Also screen category 7-9 candidates from the same snapshot:

- category 7: ban remark contains `批量操作` or `操作` plus pinyin operator after `:` / `：`
- category 8: ban remark contains `设备风险`, `行为异常`, or `ip异常`
- category 9: red long-ban marker, ban time in 2025, ban remark contains `发布联系方式`, and not already higher-priority black-list, fee/co-buy, or suspected-proxy category

Do not submit category 7-9 from table evidence alone.

### 3. Track evidence collection

Categories 7-8 require user track evidence. Category 9 also requires near-half-year device evidence plus ban/content evidence.

For category 7, open user info -> `轨迹` -> `概览`; keep the default recent-month date range; click `一机多人`; record device IDs, account counts, and date ranges.

For category 8, open user info -> `轨迹` -> `概览`; set the date shortcut to `近半年`; click `一机多人`; record device IDs and account counts.

If a backend read-only endpoint can be identified from the page's own network calls, prefer it for evidence collection. Do not inspect cookies or local/session storage. Call endpoints only through the already authenticated page context and only for read-only data.

Optimized category 7-8 flow:

1. Use `classifyTrackEvidenceCandidates()` on the table snapshot to create category 7 and category 8 candidate lists.
2. Main agent alone gathers track evidence through read-only UI/API actions. Prefer `collectTrackEvidenceBatchViaApi()` for the read-only API path; use `collectOneDeviceManySnapshot()` when falling back to the UI path.
3. Normalize evidence with `parseTrackEvidenceFromPanelText()` and include `appealId`, `category`, date range, device IDs, account counts, and date spans when available.
4. Use read-only subagents for category 7-8 judgment when there is more than a tiny sample. Build prompts with `buildTrackEvidenceSubagentPrompt()`.
5. Main agent validates returned IDs with `verifyTrackJudgmentResults()`, then groups judgments with `groupTrackJudgmentsForSubmit()`.
6. Category 7 no-handle and category 8 no-handle both use `不处理 + 六十天 + 账户登录或行为异常`, so they may be merged into one batch. Category 7 handle and category 8 handle have different unlock reasons and must not be mixed.

Optimized category 9 flow:

1. Use `classifyCategory9Candidates()` on the table/API snapshot to identify candidate IDs. Keep category 9 lower priority than categories 5, 6, and 8.
2. Main agent gathers a read-only evidence bundle with `collectCategory9EvidenceBatchViaApi()`: appeal row, UID cache, all pages of `bans_log_list`, main long-ban record, source/operator, near-half-year device counts, and nearby community/comment/info content when the source requires it.
3. Let the helper stop early for category-9 scenes that are already forced manual-review, such as `社区/资讯/社区评论 + 主记录操作人为（0）`; do not spend time on near-half-year track or nearby-content collection for those IDs.
4. Use `classifyCategory9ContactContent()` only as a first-pass content classifier. Direct 11-digit phone numbers, suspicious contact, device failures, missing devices, and unparsed device counts must stay manual-review. Standalone 5-10 digit pure numbers with non-zero first digit may be explicit QQ numbers; leading-zero sports-score/handicap context numbers must not be forced into that QQ rule.
5. Split category 9 evidence JSON across subagents when there is more than a tiny sample. Build prompts with `buildCategory9EvidenceSubagentPrompt()`.
6. Main agent validates returned IDs and action keys with `verifyCategory9JudgmentResults()`, optionally cross-checks with `judgeCategory9EvidenceBatch()`, then groups with `groupCategory9JudgmentsForSubmit()`.
7. After a category 9 batch is finalized, build one sample-library row per appeal ID with `buildCategory9SampleBackfillRecord()` and append it to `违规内容样本库V2模板.xlsx` through `appendCategory9SampleLibraryWorkbook()`. Manual-review and unsubmitted category-9 rows also go into the same workbook/sheet and default to `样本状态=待确认`; use `submitCategory9JudgmentsViaApiWithSampleBackfill()` when you already have judgments plus structured evidence because it groups, builds rows, submits the actionable groups, and backfills both submitted and manual-review rows in one run. The lower-level `submitCategory9BatchViaApiWithSampleBackfill()` still exists for already-built rows. Keep review-only columns blank unless the user has explicitly approved them.
8. Category 9 may be batch-submitted only by identical action key. Handle groups with different unlock reasons must not be mixed.

### 4. Parallel read-only judgment

Use subagents only after the main agent has prepared JSON evidence bundles. Split by independent appeal IDs or by category. Every subagent prompt must include:

- The exact category rule subset needed.
- The JSON rows/evidence to judge.
- A strict instruction: "read-only judgment only; do not use Chrome; do not submit; return JSON."

Expected subagent output shape:

```json
{
  "category": "category-8",
  "results": [
    {
      "appealId": "293798",
      "decision": "handle",
      "action": "已处理 + 解封原因：未发现设备异常，给予解封 + 回复：正常解封",
      "evidence": ["141fe1da9ffd6382d08(1)"],
      "confidence": "high",
      "needsManualReview": false
    }
  ]
}
```

Main agent must validate that every returned appeal ID belongs to the delegated input set and that no subagent invented records.
For ordinary category 1-6 batches, prefer main-agent local classification and reserve subagents for ambiguity, conflict resolution, oversized table-only review, or track-evidence judgments.
For category 7-9, subagent work starts only after the main agent has already collected the UI/API evidence JSON.

### 5. Single-agent submission

Only the main agent submits. Batch by identical action:

1. Select all IDs for one action on the same page, sorted by row index so scrolling happens in segments instead of one ID at a time.
2. Open `批量处理`.
3. Read the currently visible processing modal's appeal ID line and compare it as a set against the intended IDs.
4. Configure the exact result, interval, reply, and reason.
5. Re-read modal fields before confirming.
6. Click `确定`.
7. Verify submitted IDs disappeared from the unprocessed list.

When possible, call `submitAppealBatchViaApi({ tab, page, appealIds, action })` from `scripts/appeal_workflow_helpers.mjs` for final submission. This uses the current Chrome page's authenticated main-world `fetch` against the bounded `member/update_appeal` endpoint, never reads cookies/localStorage/session storage, builds the same payload as the frontend dialog, verifies payload IDs as a set, performs a fresh DOM pre-submit rescan, then reloads/rescans the current page until submitted IDs disappear. Use this as the preferred fast path after classification is complete and the user has confirmed the exact side-effecting action.
If API submission is unavailable or its verification fails, fall back to `submitAppealBatch({ tab, page, appealIds, action })`. It performs a fresh pre-submit target rescan by default.
The helper first tries CDP main-world fast checkbox selection for all target IDs on the current page; if that cannot verify the exact selected ID set, it falls back to the older scroll-and-click path. For `已处理` dialogs, textarea filling uses a short Playwright fill attempt followed by a coordinate typing fallback, so unlock-reason fields should not stall the whole run.

Validated API fast-path baseline on 2026-08-18: an 11-ID acceptance run across 7 distinct action batches returned `code: 0` / `操作成功` for every API batch, verified every payload ID set, and confirmed all submitted IDs disappeared after a final DOM rescan. In that run, table/evidence preparation had already completed, API submission for the 7 batches took about `4.87s`, the unified refresh/rescan took about `7.02s`, Excel receipt writing took about `0.47s`, and total execution after preparation was about `14.16s`. Treat this as a rough health check for similar small-to-medium runs; if a comparable API-submit stage is materially slower, use the status timings to identify whether the delay is evidence collection, API mutation, refresh/rescan, or Excel writing.

When multiple API action batches are submitted from the same DOM-scoped page in one confirmed run, they may share one final reload/rescan verification after each batch has passed pre-submit DOM target verification, payload ID set verification, and successful API response validation. Do not skip disappearance verification: if any payload mismatches, target IDs are missing, an API response fails, or the final rescan still shows submitted IDs, stop that batch group, record the failure, and use the UI fallback only when its modal ID verification can be completed safely.

After submission, pass the receipts to `appendAppealReceiptWorkbook()` to update `自动化申诉处理回执.xlsx` without using a temporary script file. The workbook writer defaults to Codex's bundled Python first and uses system Python only as fallback.

In API mode, the modal-ID check is replaced by API payload ID verification plus post-submit DOM disappearance verification. In UI fallback mode, if selected IDs do not match the modal IDs, cancel the modal, clear selection, and rebuild the batch.

During long runs, write progress to `${LEISU_APPEAL_RUN_STATUS_FILE}` or `${LEISU_APPEAL_WORKSPACE}/.codex-appeal-current-run.json` with `writeAppealRunStatus()` / `recordAppealRunStep()`. Keep at least the current step, DOM page total, classification hit IDs, track judgments, submit results, Excel write result, error reason, and phase timings. On a successful run, clear the temporary status file with `clearAppealRunStatus()` after the Excel receipt is written; preserve it on failure for diagnosis.

### 6. Slow-run retrospective and optimization control

If an appeal-processing run takes longer than expected, or any stage is noticeably slower than recent comparable runs, include a concise slow-run retrospective in the final report. Use the status timings, browser events, retry history, API errors, and manual observations to identify the exact slow stages.

The retrospective must include:

- what slowed down or stalled
- likely cause, separated from confirmed facts when needed
- impact on the run
- concrete optimization suggestions
- whether the suggestions require code/helper/rule-document changes

Do not change helper code, category rules, or skill documentation merely because a slow run was observed. First report the problem and suggested optimization, then wait for the user's explicit approval before implementing changes. After the user approves an optimization, update the helper and the relevant skill/project documents in the same turn so the lesson is retained for future runs.

## Batch Safety Rules

- Keep the project-facing rule document synchronized with skill rules whenever categories or handling actions change.
- Do not let subagents control Chrome or submit.
- Do not submit mixed-action IDs in one modal.
- For category 9, direct-phone, suspicious-contact, missing-device, API-failure, unparsed-device-count, and undefined-rule cases must stay manual-review.
- Do not force `300条/页` blindly. Use adaptive sizing: choose `15`, `50`, `100`, `300`, or `500` as the smallest page size covering the current DOM total.
- Do not rely on previous checkbox selections after page refresh, pagination, page-size changes, or submissions.
- Do not use broad fixed-table selectors that include the right fixed operation column; use the left fixed table row selector from the helper.
- In API submission mode, verify the `appeal_ids` payload as a set before calling `member/update_appeal`; do not use API mode if the current DOM preflight does not contain every target ID.
- Multiple API action groups may share one final DOM disappearance rescan only when every group was bounded by the same current-page DOM snapshot and passed its own preflight, payload-set, and response-code checks.
- Do not choose hidden historical dialogs; only use the current visible `处理申诉` dialog and verify its ID set when using UI fallback.
- Do not continue if a target ID is missing, already processed, or ambiguous; report it separately.
- Do not classify or submit from unscoped `appeal_list` API rows. DOM current-page IDs are the trusted candidate boundary. Unscoped API rows may only be used in `dom-matched-only` mode after matching appeal IDs already present in the DOM.
- Keep one live Chrome submission session. Avoid multiple agents touching the same admin tab.
- Before final response, include handled IDs, skipped IDs, failures, and confirmation evidence.
- When runtime exceeds expectations, report the slow stages and proposed optimizations first. Only implement and record those optimizations after the user explicitly approves.

## Receipt Format

Report by action group:

- action name
- submitted appeal IDs
- modal ID verification result, or API payload ID verification result
- post-submit verification result
- failures or manual-review IDs
