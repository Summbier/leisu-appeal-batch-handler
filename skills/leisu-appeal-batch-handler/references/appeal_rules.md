# Appeal Rules

Use these rules for Leisu admin `申诉记录` handling. All final submissions must be performed by the main agent only.

Project-facing documentation path: `${LEISU_APPEAL_WORKSPACE}/docs/leisu-appeal-handling-rules.md`. Whenever a category is added or changed, update both this reference and that project document.

Machine-readable rulebook path: `references/appeal_rules.json`. Update the JSON rulebook before editing this human-readable reference. Regenerate `references/appeal_rules.generated.md` with `node scripts/generate_appeal_rule_docs.mjs`, then run `node scripts/run_appeal_regression_tests.mjs`.

Regression fixture path: `tests/appeal_regression_cases.json`. Add anonymized cases for every new category, action key, category-9 scenario, and manual-review guard.
Content-regression workbook path: `${LEISU_APPEAL_SAMPLE_LIBRARY_WORKBOOK}` or `${LEISU_APPEAL_WORKSPACE}/outputs/appeal-content-sample-library-v2/违规内容样本库V2模板.xlsx`. Keep its maintenance record aligned with the user-category manual workbook whenever content examples change. After every finalized category 9 judgment batch, backfill one sample row per appeal ID into that workbook with `buildCategory9SampleBackfillRecord()` and `appendCategory9SampleLibraryWorkbook()`. Manual-review and unsubmitted category 9 rows stay in the same workbook/sheet and are distinguished only by `样本状态`; use the workbook-safe Excel COM writer so drawings/media remain intact, and if the sample or maintenance tab is missing, the helper may create it rather than resaving the workbook with openpyxl. Default the new rows to `样本状态=待确认`, and map `图判Hash` to the workbook's `图片Hash` column plus `单元格图片` to `单元格内图片`.

## Category 1: 未封禁用户

Definition: the user cell has no `封` marker.

Judgment: inspect the `用户` table cell. No ban icon/marker means unbanned.

Handling: `不处理`, then confirm. This category may be batch processed.

## Category 2: 长期封禁发布联系方式用户

Definition: long-ban user with a red `封` marker.

Judgment: all conditions must match:

- account level is `1-19`
- ban time is before 2025
- ban remark says `发布联系方式`

Handling: `不处理` + `六十天` + reply tag `发布联系方式`.

## Category 3: 账号注销用户

Definition: ban remark is `账号注销`.

Judgment: table ban remark contains `账号注销`.

Handling: `不处理` + `三十天` + reply tag `账号登录或行为异常` / `账户登录或行为异常` as shown by the backend UI.

## Category 4: 短封用户

Definition: the user's `封` marker is pink.

Judgment: inspect the marker color under the user nickname.

Handling: `不处理` + `一天` + manually enter `该账号并未封禁，请通过答题进行解封`.

## Category 5: 黑名单用户

Definition: the user nickname has a black `黑` marker before it.

Judgment: inspect the user cell for the black-list marker.

Handling: `不处理` + `六十天` + reply tag `违反社区版规`.

## Category 6: 合买代开用户

Definition: the user has a red `费` marker before the nickname, or ban remark contains `合买代开`.

Judgment: either marker or remark match is enough.

Handling: same as category 5: `不处理` + `六十天` + reply tag `违反社区版规`.

## Category 7: 远古封禁用户

Definition: ban remark contains `批量操作` or `操作`, and the text after `:` / `：` is a staff name in pinyin.

Evidence path: user info -> `轨迹` -> `概览`; keep default recent-month date range; click `一机多人`; read device IDs, account counts, and device date ranges.

Handle when:

- the account used one or more devices in the recent month
- every device ID has only `1-2` accounts
- each useful device range spans at least 3 days
- older device usage is weaker evidence than recent usage

Handling for handle result: `已处理` + unlock reason `封禁时间久远给予一次解封` + reply tag `正常解封`.

Do not handle when:

- multiple devices exist and any device ID has `3+` accounts
- only `1-2` devices exist but any device ID has `3+` accounts
- the useful device range is very short, not more than 2 days

Handling for do-not-handle result: `不处理` + `六十天` + reply tag `账户登录或行为异常`.

## Category 8: 疑似代理用户

Definition: ban remark contains `设备风险`, `行为异常`, or `ip异常`.

Evidence path: user info -> `轨迹` -> `概览`; set the date shortcut to `近半年`; click `一机多人`; read device IDs and account counts.

Handle when:

- every device ID found in the half-year range has exactly `1` account

Handling for handle result: `已处理` + unlock reason `未发现设备异常，给予解封` + reply tag `正常解封`.

Do not handle when:

- any single device ID in the half-year range has `2+` accounts

Handling for do-not-handle result: `不处理` + `六十天` + reply tag `账户登录或行为异常`.

## Category 9: 2025 发布联系方式长期封禁用户

Definition: all conditions must match:

- the appeal row is a long-ban user with a red `封` marker
- ban time is between `2025-01-01 00:00:00` and `2025-12-31 23:59:59`
- ban remark contains `发布联系方式`
- the row is not already a higher-priority category: blacklist, fee/co-buy, or suspected proxy

Level is not restricted. Category 9 priority is lower than category 5, category 6, and category 8.

Evidence required:

- appeal row: appeal ID, UID, level, ban time, violation speech record, ban remark
- user ban list: all pages of long-ban rows; count only rows whose `类型` is long-ban. The current ban counts too.
- main record: the long-ban row whose operation time matches the appeal row ban time. If it does not match, mark manual-review/abnormal.
- source: `聊天室`, `社区`, `社区评论`, or `资讯`
- final operator: only a `(0)` operator on the main record affects judgment
- near-half-year device evidence: use the same device-account-count standard as category 8 unless a category-9 branch states a different threshold
- content evidence: violation speech record, ban-list message/content/image, and for community-like sources nearby post/comment/info content/images around the ban time

Content classification:

- `明确联系方式`: WeChat/QQ/phone/URL/QR code/group/public-account/green-bubble/contact icons, standalone 5-10 digit QQ numbers, or clear euphemisms. Chinese-number/homophone phone strings, `上车` + letters/numbers, `❤️`/`🌏` WeChat hints can be explicit contact when the meaning is clear. Sports-score or handicap context numbers such as leading-zero score strings must not be forced into the QQ-number rule.
- `疑似联系方式`: suspicious but not enough for automatic final judgment. Always manual-review.
- `未发布联系方式`: checked available text/images and no contact info is detected.
- `违规记录为空`: the appeal-row/main-ban violation record itself is empty.
- Direct 11-digit phone numbers are manual-review even when they are clear contact. Encoded/homophone phone strings are not this exception.
- If near-half-year devices are missing, API fails, or device account count cannot be parsed, manual-review.
- If image evidence exists but has not been OCR/visually checked, do not auto-classify it as `未发布联系方式`; keep it manual-review unless text evidence already clearly decides the case.

### Category 9A: source is 聊天室

Manual-review first:

- direct 11-digit phone number
- suspicious contact
- missing/failed/unparseable near-half-year device evidence

For `明确联系方式` and main-record operator is not `(0)`:

- long-ban count `>2`: `不处理` + `六十天` + `发布联系方式`
- long-ban count `<=2` and all device account counts are `1`: `已处理` + unlock reason `封禁时间久远给予一次解封` + `正常解封`
- long-ban count `<=2`, any device account count `>=2`, and level `<20`: `不处理` + `六十天` + `发布联系方式`
- long-ban count `<=2`, any device account count `>=2`, and level `>=20`: `不处理` + `三十天` + `发布联系方式`

For `明确联系方式` and main-record operator is `(0)`:

- long-ban count `<=2` and all device account counts are `<=3`: `已处理` + unlock reason `封禁时间久远给予一次解封` + `正常解封`
- long-ban count `<=2` and any device account count `>3`: `不处理` + `六十天` + `发布联系方式`
- long-ban count `>2`: `不处理` + `六十天` + `发布联系方式`

For `违规记录为空`:

- operator `(0)`, long-ban count `<=2`, and all device account counts are `<=3`: `已处理` + unlock reason `违规记录丢失` + `正常解封`
- operator `(0)` and any device account count `>3`: `不处理` + `六十天` + `发布联系方式`
- operator `(0)`, long-ban count `>2`, and no device `>3` risk: manual-review
- operator not `(0)` and (`long-ban count >3` or any device account count `>3`): `不处理` + `六十天` + `发布联系方式`
- operator not `(0)`, long-ban count `<=3`, and all device account counts are `<=3`: `已处理` + unlock reason `违规记录丢失` + `正常解封`

For `未发布联系方式` and violation record is not empty:

- operator not `(0)`: `已处理` + unlock reason `人工误封` + `正常解封`
- operator `(0)`: `已处理` + unlock reason `机审误封` + `正常解封`

### Category 9B: source is 社区 / 社区评论 / 资讯

Treat `资讯` the same as `社区` / `社区评论`.

Manual-review first:

- direct 11-digit phone number
- suspicious contact
- missing/failed/unparseable near-half-year device evidence
- `社区评论` main-record operator `(0)`
- `社区` or `资讯` main-record operator `(0)`; this should be recorded as an abnormal scene if found

For `明确联系方式` and main-record operator is not `(0)`:

- long-ban count `>2` and all device account counts are `<=1`: `不处理` + `六十天` + `发布联系方式`
- long-ban count `<=2` and all device account counts are `<=1`: `已处理` + unlock reason `封禁时间久远给予一次解封` + `正常解封`
- any device account count `>1`: `不处理` + `三十天` + `发布联系方式`

For `未发布联系方式`:

- first confirm the recent long-ban record's violation record/content/image. If no usable content exists there, check community/comment/info posts, comments, and operations closest to the ban time.
- if no checked text/image contains contact info: `已处理` + unlock reason `正常解封一次` + `正常解封`
- if any checked content is suspicious contact: manual-review

## Batch Processing Rules

- Prefer adaptive page sizing instead of always using `300条/页`: read the current unprocessed total, then choose the smallest available page-size option that fully covers the total from `15条/页`, `50条/页`, `100条/页`, `300条/页`, `500条/页`. Example: `49` unprocessed rows should use `50条/页`.
- Use `prepareAppealListForProcessing()` at the start of a run to apply adaptive page sizing and then read the current DOM list. Use `readCurrentUnprocessedAppeals()` for later rescans. The current page DOM appeal IDs are the only trusted unprocessed scope for this run.
- `appeal_list` API data may supplement UID and read-only evidence only after matching by DOM appeal ID. If API total count differs from the DOM page total/current unprocessed count, treat it as missing current filters, record `dom-matched-only`, and do not use API rows as a candidate source.
- Complete each batch on one page because pagination clears selected rows.
- After collecting or inspecting one user's information tooltip/panel, click outside the tooltip/panel area to close it before moving to the next user. Treat any remaining user-info text as stale until a fresh panel is opened for the target user.
- Batch only users with the same exact handling action.
- For categories 1-6, use main-agent table-only classification by default. Use a read-only subagent only when the table evidence is ambiguous, candidate sets are unusually large, or the user explicitly requests review.
- For categories 7-9, first screen candidates from the table, then the main agent collects the required read-only evidence. Subagents may only judge the prepared evidence JSON.
- For categories 7-8, prefer the helper's read-only API evidence path. It builds an appeal-ID-to-UID cache only within the DOM current-page ID set, rate-limits concurrent `sls_logs` requests, and falls back to UI collection only when the API path is unavailable.
- For category 9, prefer `collectCategory9EvidenceBatchViaApi()`: it uses the UID cache, paginates `bans_log_list`, rate-limits read-only API calls, collects near-half-year device evidence, and attaches nearby community/comment/info evidence when needed.
- For category 9, let the helper stop early when ban-list evidence already forces manual review, such as `社区/资讯/社区评论` with main-record operator `(0)`. Early-stop IDs do not need near-half-year device or nearby-content collection.
- Category 7 no-handle and category 8 no-handle both use `不处理 + 六十天 + 账户登录或行为异常`, so they can share one final batch after judgment. Category 7 handle and category 8 handle have different unlock reasons and cannot be mixed.
- Category 9 IDs may share a batch only when their final `actionKey` is identical.
- Prefer `submitAppealBatchViaApi()` for final submission after the exact side-effecting action has been confirmed by the user. For category 9, `submitCategory9JudgmentsViaApiWithSampleBackfill()` is the closest end-to-end helper when you already have judgments plus structured evidence; it groups by action, builds sample rows, then calls the lower-level `submitCategory9BatchViaApiWithSampleBackfill()` so submit and sample backfill stay together. It must use only the current Chrome page's authenticated main-world `fetch`, must not read cookies/localStorage/session storage, and must call only the bounded `member/update_appeal` mutation endpoint.
- In API submission mode, build the same payload as the frontend dialog (`appeal_ids`, `result`, `action`, `reason`, `time_limit`, `reply`), verify the `appeal_ids` payload as a set against the intended IDs, run a fresh DOM pre-submit target rescan, then reload/rescan the current page until submitted IDs disappear.
- If API submission is unavailable, if the payload ID set mismatches, or if post-submit disappearance cannot be verified, stop or fall back to the UI modal path; do not silently submit by an unverified API result.
- Read table rows from the left fixed table body, not the broad fixed-table selector that also matches the right operation column.
- Select IDs sorted by row index so one scroll movement can cover nearby rows.
- Verify the modal appeal ID line as a set before confirming when using the UI modal path.
- Run a fresh pre-submit target rescan before selecting a batch.
- Verify the current visible `处理申诉` dialog only when using the UI modal path; hidden historical dialogs must be ignored.
- After confirmation, verify submitted IDs disappeared from the unprocessed list.
- Append successful batch receipts to `自动化申诉处理回执.xlsx` with the helper workbook writer when requested. The writer defaults to Codex bundled Python first and system Python only as fallback.
- During long runs, update `${LEISU_APPEAL_RUN_STATUS_FILE}` or `${LEISU_APPEAL_WORKSPACE}/.codex-appeal-current-run.json` with current step, page total, classification hit IDs, track judgments, submit results, Excel write result, error reason, and phase timings. Clear it after a successful run once the Excel receipt has been written; preserve it on failure.
- If a run takes longer than expected, include a slow-run retrospective in the final report: slow/stalled stages, confirmed facts versus likely causes, impact, and concrete optimization suggestions. Do not update helper code, category rules, or skill/project documents until the user explicitly approves the suggested optimization. After approval, implement the optimization and synchronize this reference plus the project-facing documentation.
- If the page refreshes or total count changes, rebuild selection from fresh DOM.
- After any helper or rulebook edit that can affect classification, run the offline regression suite before live submission. Treat failed regression as a blocker until the rule, fixture, or helper mismatch is understood.
