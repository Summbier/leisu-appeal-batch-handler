# Appeal Rules Generated Summary

Generated from `references/appeal_rules.json`. Rule version: `2026-08-21.v1`.

Do not edit this generated summary by hand. Update the JSON rulebook first, then rerun `node scripts/generate_appeal_rule_docs.mjs`.

## Global Policies

- Trusted candidate scope: `current-page-dom`
- Preferred submit mode: `api`
- Submit endpoint: `/v1/admin/member/update_appeal`
- Subagents readonly only: `true`

## Action Dictionary

| Action Key | Handling |
|---|---|
| `category1` | 不处理 |
| `category2` | 不处理 + 六十天 + 回复：发布联系方式 |
| `category3` | 不处理 + 三十天 + 回复：账户登录或行为异常 |
| `category4` | 不处理 + 一天 + 手动回复：该账号并未封禁，请通过答题进行解封 |
| `category5` | 不处理 + 六十天 + 回复：违反社区版规 |
| `category6` | 不处理 + 六十天 + 回复：违反社区版规 |
| `category7Handle` | 已处理 + 解封原因：封禁时间久远给予一次解封 + 回复：正常解封 |
| `category7NoHandle` | 不处理 + 六十天 + 回复：账户登录或行为异常 |
| `category8Handle` | 已处理 + 解封原因：未发现设备异常，给予解封 + 回复：正常解封 |
| `category8NoHandle` | 不处理 + 六十天 + 回复：账户登录或行为异常 |
| `category9TimeLongHandle` | 已处理 + 解封原因：封禁时间久远给予一次解封 + 回复：正常解封 |
| `category9LostRecordHandle` | 已处理 + 解封原因：违规记录丢失 + 回复：正常解封 |
| `category9HumanMistakeHandle` | 已处理 + 解封原因：人工误封 + 回复：正常解封 |
| `category9MachineMistakeHandle` | 已处理 + 解封原因：机审误封 + 回复：正常解封 |
| `category9NormalOnceHandle` | 已处理 + 解封原因：正常解封一次 + 回复：正常解封 |
| `category9ContactNoHandle60` | 不处理 + 六十天 + 回复：发布联系方式 |
| `category9ContactNoHandle30` | 不处理 + 三十天 + 回复：发布联系方式 |

## Categories

| Category | Evidence Scope | Default / Decision Actions |
|---|---|---|
| 第一类：未封禁用户 | `table` | default: `category1` |
| 第二类：长期封禁发布联系方式用户 | `table` | default: `category2` |
| 第三类：账号注销用户 | `table` | default: `category3` |
| 第四类：短封用户 | `table` | default: `category4` |
| 第五类：黑名单用户 | `table` | default: `category5` |
| 第六类：合买代开用户 | `table` | default: `category6` |
| 第七类：远古封禁用户 | `track-recent-month` | handle: `category7Handle`<br>no-handle: `category7NoHandle`<br>manual-review: manual-review |
| 第八类：疑似代理用户 | `track-near-half-year` | handle: `category8Handle`<br>no-handle: `category8NoHandle`<br>manual-review: manual-review |
| 第九类：2025 发布联系方式长期封禁用户 | `ban-list-content-track` | see detailed scenarios |

## Category 9 Scenarios

### 聊天室

- 明确联系方式 && 操作人非(0) && 长封次数 > 2 => `category9ContactNoHandle60`
- 明确联系方式 && 操作人非(0) && 长封次数 <= 2 && 所有设备账号数 == 1 => `category9TimeLongHandle`
- 明确联系方式 && 操作人非(0) && 长封次数 <= 2 && 任一设备账号数 >= 2 && 等级 < 20 => `category9ContactNoHandle60`
- 明确联系方式 && 操作人非(0) && 长封次数 <= 2 && 任一设备账号数 >= 2 && 等级 >= 20 => `category9ContactNoHandle30`
- 明确联系方式 && 操作人为(0) && 长封次数 <= 2 && 所有设备账号数 <= 3 => `category9TimeLongHandle`
- 明确联系方式 && 操作人为(0) && (长封次数 > 2 || 任一设备账号数 > 3) => `category9ContactNoHandle60`
- 违规记录为空 && 操作人为(0) && 长封次数 <= 2 && 所有设备账号数 <= 3 => `category9LostRecordHandle`
- 违规记录为空 && 操作人为(0) && 任一设备账号数 > 3 => `category9ContactNoHandle60`
- 违规记录为空 && 操作人为(0) && 长封次数 > 2 && 无设备 > 3 风险 => manual-review
- 违规记录为空 && 操作人非(0) && (长封次数 > 3 || 任一设备账号数 > 3) => `category9ContactNoHandle60`
- 违规记录为空 && 操作人非(0) && 长封次数 <= 3 && 所有设备账号数 <= 3 => `category9LostRecordHandle`
- 未发布联系方式 && 违规记录不为空 && 操作人非(0) => `category9HumanMistakeHandle`
- 未发布联系方式 && 违规记录不为空 && 操作人为(0) => `category9MachineMistakeHandle`

### 社区/社区评论/资讯

- 社区评论 && 操作人为(0) => manual-review
- 社区或资讯 && 操作人为(0) => manual-review
- 明确联系方式 && 操作人非(0) && 任一设备账号数 > 1 => `category9ContactNoHandle30`
- 明确联系方式 && 操作人非(0) && 长封次数 > 2 && 所有设备账号数 <= 1 => `category9ContactNoHandle60`
- 明确联系方式 && 操作人非(0) && 长封次数 <= 2 && 所有设备账号数 <= 1 => `category9TimeLongHandle`
- 未发布联系方式 && 已核验封禁记录及附近内容均无联系方式 => `category9NormalOnceHandle`

## Maintenance Checklist

- update this JSON rulebook first
- update references/appeal_rules.md
- update project docs/leisu-appeal-handling-rules.md
- append the user manual maintenance record
- add or update regression cases
- run scripts/run_appeal_regression_tests.mjs

