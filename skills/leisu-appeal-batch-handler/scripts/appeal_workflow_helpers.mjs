import { createHash } from "node:crypto";
import { homedir } from "node:os";
import { join } from "node:path";

const DEFAULT_LEISU_APPEAL_WORKSPACE = join(homedir(), "leisu-appeal-workspace");

export const APPEAL_LIST_URL = "https://admin.leisu.com/#/member/appealList";
export const DEFAULT_BROWSER_STEP_TIMEOUT_MS = 600000;
export const DEFAULT_UI_PAUSE_MS = 800;
export const DEFAULT_ROW_HEIGHT_PX = 48.1;
export const ADMIN_GATEWAY_BASE_URL = "https://admin-gateway.leisu.com";
export const DEFAULT_API_CONCURRENCY = 3;
export const DEFAULT_API_RATE_LIMIT_MS = 150;
export const DEFAULT_UID_CACHE_TTL_MS = 30000;
export const CODEX_BUNDLED_PYTHON_EXECUTABLE = process.env.CODEX_BUNDLED_PYTHON_EXECUTABLE || "python";
export const DEFAULT_APPEAL_RUN_STATUS_FILE = process.env.LEISU_APPEAL_RUN_STATUS_FILE || join(
  process.env.LEISU_APPEAL_WORKSPACE || DEFAULT_LEISU_APPEAL_WORKSPACE,
  ".codex-appeal-current-run.json",
);
export const DEFAULT_APPEAL_PAGE_SIZE_OPTIONS = [15, 50, 100, 300, 500];
export const DEFAULT_APPEAL_RULEBOOK_URL = new URL("../references/appeal_rules.json", import.meta.url);

export const APPEAL_READONLY_API_ENDPOINTS = {
  appealList: "/v1/admin/member/appeal_list",
  slsLogs: "/v1/admin/report/sls_logs",
  bansLogList: "/v1/admin/member/bans_log_list",
  groupPostListV2: "/v1/admin/group/post_list_v2",
  groupCommentList: "/v1/admin/group/comment_list",
  groupPostCommentList: "/v1/admin/group/post_comment_list",
  intelligenceList: "/v1/admin/intelligence/list",
  intelligenceCommentList: "/v1/admin/intelligence/comment_list",
};

export const APPEAL_MUTATION_API_ENDPOINTS = {
  updateAppeal: "/v1/admin/member/update_appeal",
};

export const APPEAL_RESULT_VALUES = {
  "已处理": 1,
  "不处理": 2,
};

export const APPEAL_INTERVAL_DAYS = {
  "一天": 1,
  "七天": 7,
  "十五天": 15,
  "三十天": 30,
  "六十天": 60,
  "一年": 365,
};

export const APPEAL_REPLY_TEXTS = {
  "正常解封": "尊敬的用户：您的账号已解封，可正常使用，您可以去房管主页查看规则",
  "异地登录": "尊敬的用户：检测到您账户存在非常用地址登录的情况，请您立即修改密码并在之后使用中保护好账号安全，杜绝租借、转让、泄露账号的行为。",
  "天级流控": "尊敬的用户：您的帐号已解封，当前账号由系统监测到仍存在登录风险，请及时修改密码。",
  "站内信警告": "尊敬的用户：您的帐号已解封，请遵守社区版规，如再有违反社区版规行为将永久封号！ ",
  "延迟解封": "尊敬的用户：您的帐号已通过申诉处理，将会在今日解封。解封后请您严格遵守社区版规，如再有违反社区版规行为将永久封号！ ",
  "发布联系方式": "您好，由于您在聊天室、资讯或社区内发布或诱导他人发布联系方式，被系统封禁!因此您的申诉暂时无法通过。",
  "违法传播互联网彩票信息": "由于您在聊天室、资讯或社区内发布违法互联网彩票信息，被系统封禁!因此您的申诉无法通过。",
  "辱骂他人或雷速官方": "尊敬的用户：您好，由于您在聊天室、资讯或社区内发布辱骂他人或雷速平台的信息，被系统封禁!因此您的申诉无法通过。",
  "发布违法信息": "尊敬的用户：您好，由于您在聊天室、资讯或社区内发布违反国家法律法规的信息，被系统永久封禁且不接受申诉!",
  "发布虚假信息": "尊敬的用户，您因发布虚假信息，情节特别严重，影响特别恶劣，被系统封禁!因此您的申诉无法通过。",
  "违反社区版规": "尊敬的用户：您好，由于您在聊天室、资讯或社区内发布的信息违反雷速社区版规，被系统封禁!因此您的申诉无法通过。",
  "账户登录或行为异常": "尊敬的用户：您好，由于您的账号登录或行为异常，被系统封禁!因此您的申诉无法通过。",
  "账号登录或行为异常": "尊敬的用户：您好，由于您的账号登录或行为异常，被系统封禁!因此您的申诉无法通过。",
  "多次违规": "尊敬的用户：您好，由于您的账号存在多次违规的行为，被系统封禁!因此您的申诉无法通过。",
  "站内信回复": "尊敬的用户：您好，系统已收到您的申诉请求，请您注意回复官方站内信，配合申诉调查，谢谢。",
};

export const APPEAL_SELECTORS = {
  leftFixedRows: ".el-table__fixed:not(.el-table__fixed-right) .el-table__fixed-body-wrapper tbody tr",
  bodyRows: ".el-table__body-wrapper tbody tr",
  bodyScroller: ".el-table__body-wrapper",
  activeDialog: ".el-dialog",
  checkbox: "label.el-checkbox, .el-checkbox__inner, input[type=checkbox]",
  checked: ".el-checkbox__input.is-checked, label.is-checked, input[type=checkbox]:checked",
  batchButtonText: "批量处理",
  confirmButtonText: "确 定",
  cancelButtonText: "取 消",
};

export const CATEGORY_ACTIONS = {
  category1: { result: "不处理" },
  category2: { result: "不处理", interval: "六十天", reply: "发布联系方式" },
  category3: { result: "不处理", interval: "三十天", reply: "账户登录或行为异常" },
  category4: { result: "不处理", interval: "一天", manualReply: "该账号并未封禁，请通过答题进行解封" },
  category5: { result: "不处理", interval: "六十天", reply: "违反社区版规" },
  category6: { result: "不处理", interval: "六十天", reply: "违反社区版规" },
  category7Handle: { result: "已处理", reason: "封禁时间久远给予一次解封", reply: "正常解封" },
  category7NoHandle: { result: "不处理", interval: "六十天", reply: "账户登录或行为异常" },
  category8Handle: { result: "已处理", reason: "未发现设备异常，给予解封", reply: "正常解封" },
  category8NoHandle: { result: "不处理", interval: "六十天", reply: "账户登录或行为异常" },
  category9TimeLongHandle: { result: "已处理", reason: "封禁时间久远给予一次解封", reply: "正常解封" },
  category9LostRecordHandle: { result: "已处理", reason: "违规记录丢失", reply: "正常解封" },
  category9HumanMistakeHandle: { result: "已处理", reason: "人工误封", reply: "正常解封" },
  category9MachineMistakeHandle: { result: "已处理", reason: "机审误封", reply: "正常解封" },
  category9NormalOnceHandle: { result: "已处理", reason: "正常解封一次", reply: "正常解封" },
  category9ContactNoHandle60: { result: "不处理", interval: "六十天", reply: "发布联系方式" },
  category9ContactNoHandle30: { result: "不处理", interval: "三十天", reply: "发布联系方式" },
};

export const TRACK_EVIDENCE_CONFIGS = {
  category7: {
    label: "远古封禁用户",
    dateRange: "近一个月",
    dateShortcut: null,
    rangeSeconds: 30 * 24 * 60 * 60,
    actionKeys: ["category7Handle", "category7NoHandle"],
  },
  category8: {
    label: "疑似代理用户",
    dateRange: "近半年",
    dateShortcut: "近半年",
    rangeSeconds: 180 * 24 * 60 * 60,
    actionKeys: ["category8Handle", "category8NoHandle"],
  },
  category9: {
    label: "2025发布联系方式长封用户",
    dateRange: "近半年",
    dateShortcut: "近半年",
    rangeSeconds: 180 * 24 * 60 * 60,
    actionKeys: [
      "category9TimeLongHandle",
      "category9LostRecordHandle",
      "category9HumanMistakeHandle",
      "category9MachineMistakeHandle",
      "category9NormalOnceHandle",
      "category9ContactNoHandle60",
      "category9ContactNoHandle30",
    ],
  },
};

export const TRACK_RULE_TEXT = {
  category7: [
    "第七类远古封禁用户：封禁备注含“批量操作”或“操作”，且冒号后是人名拼音。",
    "证据范围：用户信息 -> 轨迹 -> 概览，保持默认近一个月，点击一机多人。",
    "处理：近一个月内有一个或多个设备；每个设备仅 1-2 个账号；每个用于判断的设备起止跨度大于等于 3 天。动作：category7Handle。",
    "不处理：任一设备 3+ 账号，或设备起止跨度不超过 2 天。动作：category7NoHandle。",
    "证据不足：无设备、缺少设备账号数、或需要设备跨度但证据未提供时，needsManualReview=true。",
  ].join("\n"),
  category8: [
    "第八类疑似代理用户：封禁备注含“设备风险”、“行为异常”或“ip异常”。",
    "证据范围：用户信息 -> 轨迹 -> 概览，日期选择近半年，点击一机多人。",
    "处理：近半年内所有设备 ID 下均只有 1 个账号。动作：category8Handle。",
    "不处理：任意一个设备 ID 下存在 2+ 个账号。动作：category8NoHandle。",
    "证据不足：无设备或缺少设备账号数时，needsManualReview=true。",
  ].join("\n"),
};

export const BAN_SOURCE_LABELS = {
  0: "未知/后台",
  1: "社区",
  2: "聊天室",
  3: "资讯",
  4: "社区评论",
};

export const CATEGORY9_RULE_TEXT = [
  "第九类定义：长期封禁用户，封禁时间在 2025-01-01 至 2025-12-31，封禁备注包含“发布联系方式”。不限制等级；优先级低于黑名单、合买代开、疑似代理。",
  "先定性违规内容：明确联系方式、疑似联系方式、未发布联系方式、违规记录为空。直接 11 位手机号即使属于明确联系方式也必须人工复核；中文大写/谐音手机号、独立 5-10 位纯数字 QQ 号、上车+字母数字、微信/QQ/群号/网址/二维码/公众号/绿泡泡/爱心/地球等暗语能明确确认联系方式时，按明确联系方式。",
  "所有第九类自动判断都需要近半年设备证据。近半年无设备、接口失败、设备账号数无法解析时，人工复核。",
  "聊天室-明确联系方式-操作人非(0)：长封次数>2 => category9ContactNoHandle60；长封次数<=2 且所有设备账号数均为1 => category9TimeLongHandle；长封次数<=2 且任一设备账号数>=2 且等级<20 => category9ContactNoHandle60；长封次数<=2 且任一设备账号数>=2 且等级>=20 => category9ContactNoHandle30。",
  "聊天室-明确联系方式-操作人为(0)：长封次数<=2 且所有设备账号数均<=3 => category9TimeLongHandle；长封次数<=2 且任一设备账号数>3 => category9ContactNoHandle60；长封次数>2 => category9ContactNoHandle60。",
  "聊天室-违规记录为空：操作人为(0)且长封次数<=2且所有设备账号数均<=3 => category9LostRecordHandle；操作人为(0)且任一设备账号数>3 => category9ContactNoHandle60；操作人为(0)且长封次数>2且无设备>3风险 => 人工复核；操作人非(0)且(长封次数>3或任一设备账号数>3) => category9ContactNoHandle60；操作人非(0)且长封次数<=3且所有设备账号数均<=3 => category9LostRecordHandle。",
  "聊天室-未发布联系方式且违规记录不为空：操作人非(0) => category9HumanMistakeHandle；操作人为(0) => category9MachineMistakeHandle。聊天室-疑似联系方式 => 人工复核。",
  "社区/社区评论/资讯-明确联系方式-操作人非(0)：长封次数>2且所有设备账号数均<=1 => category9ContactNoHandle60；长封次数<=2且所有设备账号数均<=1 => category9TimeLongHandle；任一设备账号数>1 => category9ContactNoHandle30。",
  "社区评论操作人为(0)人工复核。社区/资讯若发现操作人为(0)，记录异常并人工复核。",
  "社区/社区评论/资讯-未发布联系方式：需要核对封禁记录和社区/评论/资讯近封禁时间内容；若均未检测到联系方式 => category9NormalOnceHandle；若疑似联系方式 => 人工复核。",
].join("\n");

export function sameSet(a, b) {
  const aa = [...new Set((a || []).map(String))].sort();
  const bb = [...new Set((b || []).map(String))].sort();
  return aa.length === bb.length && aa.every((value, index) => value === bb[index]);
}

export function chunkArray(items, chunkCount) {
  const chunks = Array.from({ length: Math.max(1, chunkCount) }, () => []);
  items.forEach((item, index) => chunks[index % chunks.length].push(item));
  return chunks.filter(chunk => chunk.length);
}

function normalizeComparableRuleValue(value) {
  if (value === undefined || value === null || value === "") return "";
  return String(value);
}

export async function loadAppealRulebook(rulebookUrl = DEFAULT_APPEAL_RULEBOOK_URL) {
  const { readFile } = await import("node:fs/promises");
  const text = await readFile(rulebookUrl, "utf8");
  const rulebook = JSON.parse(text);
  const validation = validateAppealRulebook(rulebook);
  if (!validation.ok) {
    throw new Error(`Invalid appeal rulebook: ${validation.errors.join("; ")}`);
  }
  return rulebook;
}

export function validateAppealRulebook(rulebook = {}) {
  const errors = [];
  const warnings = [];
  const actions = rulebook.actions || {};
  const categories = Array.isArray(rulebook.categories) ? rulebook.categories : [];

  if (rulebook.schemaVersion !== "appeal-rules.v1") errors.push("schemaVersion must be appeal-rules.v1");
  if (!rulebook.ruleVersion) errors.push("ruleVersion is required");
  if (!actions || typeof actions !== "object" || Array.isArray(actions)) errors.push("actions must be an object");
  if (!categories.length) errors.push("categories must be a non-empty array");

  const actionKeys = new Set(Object.keys(actions));
  for (const [key, action] of Object.entries(actions)) {
    if (!action || typeof action !== "object" || Array.isArray(action)) {
      errors.push(`action ${key} must be an object`);
      continue;
    }
    if (!["已处理", "不处理"].includes(action.result)) errors.push(`action ${key} has invalid result`);
    if (action.result === "已处理" && !action.reason) warnings.push(`handled action ${key} has no unlock reason`);
    if (action.result === "不处理" && !action.interval && !action.manualReply && key !== "category1") {
      warnings.push(`no-handle action ${key} has no interval/manualReply`);
    }
  }

  const categoryKeys = new Set();
  for (const category of categories) {
    if (!category?.key) errors.push("category key is required");
    else categoryKeys.add(category.key);
    if (!category?.name) errors.push(`category ${category?.key || "?"} name is required`);
    if (!category?.evidenceScope) warnings.push(`category ${category?.key || "?"} evidenceScope is missing`);
    if (category.defaultActionKey && !actionKeys.has(category.defaultActionKey)) {
      errors.push(`category ${category.key} defaultActionKey ${category.defaultActionKey} is missing from actions`);
    }
    for (const decision of category.decisions || []) {
      if (decision.actionKey && !actionKeys.has(decision.actionKey)) {
        errors.push(`category ${category.key} decision actionKey ${decision.actionKey} is missing from actions`);
      }
    }
  }

  for (const [sourceName, source] of Object.entries(rulebook.category9?.sources || {})) {
    for (const scenario of source.scenarios || []) {
      if (scenario.actionKey && !actionKeys.has(scenario.actionKey)) {
        errors.push(`category9 ${sourceName} scenario actionKey ${scenario.actionKey} is missing from actions`);
      }
      if (!scenario.actionKey && !scenario.manualReview) {
        warnings.push(`category9 ${sourceName} scenario without actionKey should declare manualReview=true`);
      }
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    warnings,
    actionKeys: [...actionKeys],
    categoryKeys: [...categoryKeys],
    ruleVersion: rulebook.ruleVersion || "",
  };
}

export function diffRulebookActionsAgainstHelper(rulebook = {}, helperActions = CATEGORY_ACTIONS) {
  const ruleActions = rulebook.actions || {};
  const missingInRulebook = Object.keys(helperActions).filter(key => !ruleActions[key]);
  const missingInHelper = Object.keys(ruleActions).filter(key => !helperActions[key]);
  const mismatched = [];

  for (const [key, helperAction] of Object.entries(helperActions)) {
    const ruleAction = ruleActions[key];
    if (!ruleAction) continue;
    for (const field of ["result", "interval", "reply", "manualReply", "reason"]) {
      const helperValue = normalizeComparableRuleValue(helperAction[field]);
      const ruleValue = normalizeComparableRuleValue(ruleAction[field]);
      if (helperValue !== ruleValue) {
        mismatched.push({ actionKey: key, field, helperValue, rulebookValue: ruleValue });
      }
    }
  }

  return {
    ok: missingInRulebook.length === 0 && missingInHelper.length === 0 && mismatched.length === 0,
    missingInRulebook,
    missingInHelper,
    mismatched,
  };
}

const defaultAppealWorkflowCache = {
  fetchedAt: 0,
  cacheKey: "",
  rows: [],
  rowsById: new Map(),
  uidByAppealId: new Map(),
  apiScope: null,
};

const DEFAULT_APPEAL_RUN_STATUS = {
  currentStep: "",
  pageTotal: null,
  currentPageCount: null,
  currentAppealIds: [],
  classificationHitIds: {},
  trackJudgmentResults: {},
  submitResults: [],
  excelWriteResult: null,
  errorReason: "",
  timings: [],
};

function ensureStringId(value) {
  return String(value ?? "").trim();
}

function parseMaybeJson(value) {
  if (!value) return {};
  if (typeof value === "object") return value;
  if (typeof value !== "string") return {};
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function normalizeAppealRunStatus(update = {}, previous = {}) {
  const now = new Date().toISOString();
  const startedAt = previous.startedAt || update.startedAt || now;
  return {
    ...DEFAULT_APPEAL_RUN_STATUS,
    ...previous,
    ...update,
    runId: previous.runId || update.runId || `appeal-${Date.now()}`,
    startedAt,
    updatedAt: now,
    classificationHitIds: {
      ...(DEFAULT_APPEAL_RUN_STATUS.classificationHitIds || {}),
      ...(previous.classificationHitIds || {}),
      ...(update.classificationHitIds || {}),
    },
    trackJudgmentResults: {
      ...(DEFAULT_APPEAL_RUN_STATUS.trackJudgmentResults || {}),
      ...(previous.trackJudgmentResults || {}),
      ...(update.trackJudgmentResults || {}),
    },
    submitResults: update.submitResults || previous.submitResults || [],
    timings: update.timings || previous.timings || [],
  };
}

export async function readAppealRunStatus(options = {}) {
  const statusFilePath = options.statusFilePath || DEFAULT_APPEAL_RUN_STATUS_FILE;
  const { promises: fs } = await import("node:fs");
  try {
    return JSON.parse(await fs.readFile(statusFilePath, "utf8"));
  } catch {
    return null;
  }
}

export async function writeAppealRunStatus(update = {}, options = {}) {
  const statusFilePath = options.statusFilePath || DEFAULT_APPEAL_RUN_STATUS_FILE;
  const { promises: fs } = await import("node:fs");
  const path = await import("node:path");
  const previous = options.merge === false ? {} : (await readAppealRunStatus(options)) || {};
  const state = normalizeAppealRunStatus(update, previous);
  await fs.mkdir(path.dirname(statusFilePath), { recursive: true });
  await fs.writeFile(statusFilePath, `${JSON.stringify(state, null, 2)}\n`, "utf8");
  return state;
}

export async function recordAppealRunStep(currentStep, update = {}, options = {}) {
  const startedAt = Date.now();
  const state = await writeAppealRunStatus({ currentStep, ...update }, options);
  return {
    state,
    async finish(extra = {}) {
      const latest = (await readAppealRunStatus(options)) || state;
      const timing = {
        step: currentStep,
        startedAt: new Date(startedAt).toISOString(),
        finishedAt: new Date().toISOString(),
        elapsedMs: Date.now() - startedAt,
      };
      return await writeAppealRunStatus({
        ...extra,
        currentStep: extra.currentStep || currentStep,
        timings: [...(latest.timings || []), timing],
      }, options);
    },
  };
}

export async function clearAppealRunStatus(options = {}) {
  const statusFilePath = options.statusFilePath || DEFAULT_APPEAL_RUN_STATUS_FILE;
  const { promises: fs } = await import("node:fs");
  try {
    await fs.unlink(statusFilePath);
    return { cleared: true, statusFilePath };
  } catch (error) {
    if (error?.code === "ENOENT") return { cleared: false, statusFilePath, reason: "not-found" };
    throw error;
  }
}

function unixTimeText(value) {
  const timestamp = Number(value);
  if (!Number.isFinite(timestamp)) return "";
  const date = new Date(timestamp * 1000);
  const pad = part => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function unixDateSpanDays(start, end) {
  const startNumber = Number(start);
  const endNumber = Number(end);
  if (!Number.isFinite(startNumber) || !Number.isFinite(endNumber)) return null;
  return Math.round((endNumber - startNumber) / 86400);
}

function buildDeviceAccountCountQuery(deviceIds) {
  const uniqueIds = [...new Set((deviceIds || []).filter(Boolean).map(String))];
  if (!uniqueIds.length) return "";
  const condition = uniqueIds
    .map((deviceId, index) => `${index ? " or " : ""}device_id:${deviceId}`)
    .join("");
  return `${condition} | SELECT device_id,approx_distinct(uid) as uid WHERE uid != '' GROUP BY device_id`;
}

async function getCdpCapability(tab, options = {}) {
  if (options.cdp) return options.cdp;
  if (!tab?.capabilities?.get) throw new Error("Chrome tab with CDP capability is required for read-only API collection");
  return await tab.capabilities.get("cdp");
}

async function evaluateMainWorldJson(tab, expression, options = {}) {
  const cdp = await getCdpCapability(tab, options);
  const result = await cdp.send("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  }, { timeoutMs: options.timeoutMs ?? DEFAULT_BROWSER_STEP_TIMEOUT_MS });

  if (result?.exceptionDetails) {
    throw new Error(`Main-world evaluation failed: ${JSON.stringify(result.exceptionDetails).slice(0, 500)}`);
  }
  const value = result?.result?.value;
  if (typeof value !== "string") return value;
  return JSON.parse(value);
}

export async function postReadOnlyAdminGatewayJson(tab, endpoint, data = {}, options = {}) {
  const allowedEndpoints = new Set(Object.values(APPEAL_READONLY_API_ENDPOINTS));
  if (!allowedEndpoints.has(endpoint) && options.allowAnyEndpoint !== true) {
    throw new Error(`Endpoint is not registered as read-only: ${endpoint}`);
  }
  const url = `${options.apiBaseUrl || ADMIN_GATEWAY_BASE_URL}${endpoint}`;
  const expression = `(async () => {
    const response = await fetch(${JSON.stringify(url)}, {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(${JSON.stringify(data)})
    });
    const text = await response.text();
    let json;
    try { json = JSON.parse(text); } catch { json = { raw: text }; }
    return JSON.stringify({ status: response.status, ok: response.ok, json });
  })()`;
  const payload = await evaluateMainWorldJson(tab, expression, options);
  if (!payload?.ok && options.throwOnHttpError !== false) {
    throw new Error(`Read-only API request failed: ${endpoint} status=${payload?.status}`);
  }
  return payload;
}

export async function getReadOnlyAdminGatewayJson(tab, endpoint, query = {}, options = {}) {
  const allowedEndpoints = new Set(Object.values(APPEAL_READONLY_API_ENDPOINTS));
  if (!allowedEndpoints.has(endpoint) && options.allowAnyEndpoint !== true) {
    throw new Error(`Endpoint is not registered as read-only: ${endpoint}`);
  }
  const url = new URL(`${options.apiBaseUrl || ADMIN_GATEWAY_BASE_URL}${endpoint}`);
  for (const [key, value] of Object.entries(query || {})) {
    if (value !== undefined && value !== null && value !== "") url.searchParams.set(key, String(value));
  }
  const expression = `(async () => {
    const response = await fetch(${JSON.stringify(url.toString())}, {
      method: "GET",
      credentials: "include"
    });
    const text = await response.text();
    let json;
    try { json = JSON.parse(text); } catch { json = { raw: text }; }
    return JSON.stringify({ status: response.status, ok: response.ok, json });
  })()`;
  const payload = await evaluateMainWorldJson(tab, expression, options);
  if (!payload?.ok && options.throwOnHttpError !== false) {
    throw new Error(`Read-only API request failed: ${endpoint} status=${payload?.status}`);
  }
  return payload;
}

export async function postAppealMutationAdminGatewayJson(tab, endpoint, data = {}, options = {}) {
  const allowedEndpoints = new Set(Object.values(APPEAL_MUTATION_API_ENDPOINTS));
  if (!allowedEndpoints.has(endpoint) && options.allowAnyMutationEndpoint !== true) {
    throw new Error(`Endpoint is not registered as appeal mutation: ${endpoint}`);
  }
  const url = `${options.apiBaseUrl || ADMIN_GATEWAY_BASE_URL}${endpoint}`;
  const expression = `(async () => {
    const response = await fetch(${JSON.stringify(url)}, {
      method: "POST",
      credentials: "include",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(${JSON.stringify(data)})
    });
    const text = await response.text();
    let json;
    try { json = JSON.parse(text); } catch { json = { raw: text }; }
    return JSON.stringify({ status: response.status, ok: response.ok, json });
  })()`;
  const payload = await evaluateMainWorldJson(tab, expression, options);
  if (!payload?.ok && options.throwOnHttpError !== false) {
    throw new Error(`Appeal mutation request failed: ${endpoint} status=${payload?.status}`);
  }
  return payload;
}

export async function readAppealListViaApi(tab, options = {}) {
  const requestBody = {
    page: options.page ?? 1,
    limit: options.limit ?? 300,
    ...(options.filters || {}),
  };
  const response = await postReadOnlyAdminGatewayJson(tab, APPEAL_READONLY_API_ENDPOINTS.appealList, requestBody, options);
  if (response.json?.code !== 0) {
    throw new Error(`appeal_list returned non-zero code: ${JSON.stringify(response.json).slice(0, 500)}`);
  }
  return {
    fetchedAt: Date.now(),
    requestBody,
    total: response.json.total,
    rows: Array.isArray(response.json.data) ? response.json.data : [],
  };
}

export async function getAppealUidMapViaApi(tab, options = {}) {
  const cache = options.cache || defaultAppealWorkflowCache;
  const trustedAppealIds = new Set([
    ...((options.trustedAppealIds || options.currentAppeals?.ids || []).map?.(String) || []),
    ...((options.currentAppeals?.rows || []).map?.(row => String(row.appealId || row.id || "")) || []),
  ].filter(Boolean));
  const cacheKey = JSON.stringify({
    page: options.page ?? 1,
    limit: options.limit ?? 300,
    filters: options.filters || {},
    trustedAppealIds: [...trustedAppealIds].sort(),
  });
  const ttlMs = options.cacheTtlMs ?? DEFAULT_UID_CACHE_TTL_MS;
  const fresh = cache.cacheKey === cacheKey && cache.fetchedAt && Date.now() - cache.fetchedAt < ttlMs;
  if (!options.forceRefresh && fresh) {
    return { ...cache, fromCache: true };
  }

  const list = await readAppealListViaApi(tab, options);
  const apiScope = assessAppealListApiScope({
    apiTotal: list.total,
    pageTotal: options.pageTotal ?? options.currentAppeals?.pageTotal,
    currentPageCount: options.currentPageCount ?? options.currentAppeals?.currentPageCount ?? (trustedAppealIds.size || null),
    requestLimit: list.requestBody?.limit,
  }, options);
  const rowsById = new Map();
  const uidByAppealId = new Map();
  for (const row of list.rows) {
    const appealId = ensureStringId(row?.id);
    if (!appealId) continue;
    if (trustedAppealIds.size && !trustedAppealIds.has(appealId)) continue;
    if (trustedAppealIds.size && apiScope.apiSafeForMatchedIdSupplement === false) continue;
    rowsById.set(appealId, row);
    if (row?.uid !== undefined && row?.uid !== null) uidByAppealId.set(appealId, row.uid);
  }
  Object.assign(cache, {
    cacheKey,
    fetchedAt: list.fetchedAt,
    rows: list.rows,
    rowsById,
    uidByAppealId,
    total: list.total,
    apiScope,
  });
  return { ...cache, fromCache: false };
}

export async function readSlsLogsViaApi(tab, data, options = {}) {
  const response = await postReadOnlyAdminGatewayJson(tab, APPEAL_READONLY_API_ENDPOINTS.slsLogs, data, options);
  if (response.json?.code !== 0) {
    throw new Error(`sls_logs returned non-zero code: ${JSON.stringify(response.json).slice(0, 500)}`);
  }
  return response.json;
}

export async function readBanLogListViaApi(tab, uid, options = {}) {
  const memberId = uid ?? options.memberId;
  if (!memberId) throw new Error("uid/memberId is required for bans_log_list");
  const limit = Math.max(1, Number(options.limit ?? options.banLogLimit ?? 50));
  const firstPayload = {
    page: 1,
    limit,
    search_cond: { member_id: memberId },
  };
  const firstResponse = await postReadOnlyAdminGatewayJson(tab, APPEAL_READONLY_API_ENDPOINTS.bansLogList, firstPayload, options);
  if (firstResponse.json?.code !== 0) {
    throw new Error(`bans_log_list returned non-zero code: ${JSON.stringify(firstResponse.json).slice(0, 500)}`);
  }

  const total = Number(firstResponse.json.total ?? firstResponse.json.data?.length ?? 0);
  const rows = Array.isArray(firstResponse.json.data) ? [...firstResponse.json.data] : [];
  const pageCount = Math.ceil(total / limit);
  for (let pageNumber = 2; pageNumber <= pageCount; pageNumber += 1) {
    const response = await postReadOnlyAdminGatewayJson(tab, APPEAL_READONLY_API_ENDPOINTS.bansLogList, {
      ...firstPayload,
      page: pageNumber,
    }, options);
    if (response.json?.code !== 0) {
      throw new Error(`bans_log_list page ${pageNumber} returned non-zero code: ${JSON.stringify(response.json).slice(0, 500)}`);
    }
    if (Array.isArray(response.json.data)) rows.push(...response.json.data);
    if (options.rateLimitMs) await sleep(options.rateLimitMs);
  }

  return {
    uid: memberId,
    total,
    limit,
    pages: Math.max(1, pageCount),
    rows,
  };
}

export async function mapWithConcurrency(items, mapper, options = {}) {
  const input = Array.isArray(items) ? items : [];
  const concurrency = Math.max(1, Number(options.concurrency ?? DEFAULT_API_CONCURRENCY));
  const rateLimitMs = Math.max(0, Number(options.rateLimitMs ?? DEFAULT_API_RATE_LIMIT_MS));
  const results = [];
  for (let index = 0; index < input.length; index += concurrency) {
    const chunk = input.slice(index, index + concurrency);
    const chunkResults = await Promise.all(chunk.map((item, chunkIndex) => mapper(item, index + chunkIndex)));
    results.push(...chunkResults);
    if (rateLimitMs && index + concurrency < input.length) await sleep(rateLimitMs);
  }
  return results;
}

export async function collectOneTrackEvidenceViaApi(tab, candidate, options = {}) {
  const appealId = ensureStringId(candidate?.appealId || candidate?.id);
  if (!appealId) throw new Error("appealId is required for API track evidence collection");
  const category = candidate?.category || candidate?.trackCategory || "category7";
  const config = TRACK_EVIDENCE_CONFIGS[category] || TRACK_EVIDENCE_CONFIGS.category7;
  const toTime = Number(options.toTime ?? Math.floor(Date.now() / 1000));
  const fromTime = Number(options.fromTime ?? (toTime - (options.rangeSeconds ?? config.rangeSeconds ?? 30 * 24 * 60 * 60)));
  const appealRow = options.rowsById?.get?.(appealId);
  const uid = candidate?.uid ?? options.uidByAppealId?.get?.(appealId) ?? appealRow?.uid;
  const base = {
    ...candidate,
    appealId,
    category,
    uid: uid ?? null,
    dateRange: options.dateRange || config.dateRange || "",
    from_time: fromTime,
    to_time: toTime,
    errors: [],
  };

  if (!uid) return { ...base, devices: [], errors: ["UID not found from appeal_list API cache"] };

  try {
    const deviceQuery = `uid:${uid} | SELECT device_id,platform,channel,dev_info,min(ctime) as mix_time, max(ctime) as max_time, count(1) as count GROUP BY device_id,platform,channel,dev_info ORDER BY max_time DESC LIMIT 25`;
    const deviceResponse = await readSlsLogsViaApi(tab, {
      logstore: "track_log",
      to_time: toTime,
      from_time: fromTime,
      query: deviceQuery,
    }, options);

    const rawDevices = (deviceResponse.data || []).filter(device => device?.device_id);
    const countQuery = buildDeviceAccountCountQuery(rawDevices.map(device => device.device_id));
    const countMap = new Map();
    if (countQuery) {
      const countResponse = await readSlsLogsViaApi(tab, {
        logstore: "track_log",
        to_time: toTime,
        from_time: fromTime,
        query: countQuery,
      }, options);
      for (const row of countResponse.data || []) {
        countMap.set(row.device_id, Number(row.uid));
      }
    }

    const devices = rawDevices.map(device => ({
      device: device.device_id,
      device_id: device.device_id,
      platform: device.platform || "",
      channel: device.channel || "",
      dev_info: device.dev_info || "",
      loginCount: Number(device.count),
      count: Number.isFinite(countMap.get(device.device_id)) ? countMap.get(device.device_id) : null,
      user_count: Number.isFinite(countMap.get(device.device_id)) ? countMap.get(device.device_id) : null,
      mix_time: device.mix_time,
      max_time: device.max_time,
      mix_time_text: unixTimeText(device.mix_time),
      max_time_text: unixTimeText(device.max_time),
      dateSpanDays: unixDateSpanDays(device.mix_time, device.max_time),
    }));

    return {
      ...base,
      appealListBanExtra: appealRow?.extra || "",
      deviceQueryCompleted: deviceResponse.is_completed,
      devices,
    };
  } catch (error) {
    return { ...base, devices: [], errors: [String(error?.message || error)] };
  }
}

export async function collectTrackEvidenceBatchViaApi(tab, candidates, options = {}) {
  const cache = await getAppealUidMapViaApi(tab, options);
  const results = await mapWithConcurrency(candidates || [], candidate => collectOneTrackEvidenceViaApi(tab, candidate, {
    ...options,
    rowsById: cache.rowsById,
    uidByAppealId: cache.uidByAppealId,
  }), {
    concurrency: options.concurrency ?? DEFAULT_API_CONCURRENCY,
    rateLimitMs: options.rateLimitMs ?? DEFAULT_API_RATE_LIMIT_MS,
  });
  return {
    generatedAt: new Date().toISOString(),
    total: results.length,
    uidCache: {
      fromCache: cache.fromCache,
      fetchedAt: cache.fetchedAt,
      total: cache.total,
      size: cache.uidByAppealId?.size || 0,
    },
    results,
  };
}

export async function extractAppealRows(page) {
  return await page.evaluate((selectors) => {
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    const rectVisible = el => {
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 0 && rect.height > 0;
    };
    const fixedRows = Array.from(document.querySelectorAll(selectors.leftFixedRows));
    const bodyRows = Array.from(document.querySelectorAll(selectors.bodyRows));

    return fixedRows.map((fixedRow, index) => {
      const fixedText = textOf(fixedRow);
      const bodyRow = bodyRows[index];
      const bodyText = textOf(bodyRow);
      const appealId = fixedText.match(/\b\d{5,}\b/)?.[0] || "";
      const userEl = fixedRow.querySelector(".showInfo.user-name, .user-name");
      const nick = textOf(userEl);
      const levelText = fixedText.match(/Lv\.?\s*\d+|Lv\d+/i)?.[0] || "";
      const level = Number(levelText.match(/\d+/)?.[0] || NaN);
      const markerNodes = Array.from(fixedRow.querySelectorAll("*")).filter(el => rectVisible(el));
      const markers = markerNodes.map(el => {
        const text = textOf(el);
        if (!["封", "黑", "费"].includes(text)) return null;
        const style = getComputedStyle(el);
        return {
          text,
          color: style.color,
          backgroundColor: style.backgroundColor,
          className: String(el.className || ""),
        };
      }).filter(Boolean);

      return {
        appealId,
        nick,
        level,
        levelText,
        fixedText,
        bodyText,
        rowIndex: index,
        markers,
        hasBanMarker: markers.some(marker => marker.text === "封") || /\s封(\s|$)/.test(fixedText),
        hasBlackMarker: markers.some(marker => marker.text === "黑") || /\s黑(\s|$)/.test(fixedText),
        hasFeeMarker: markers.some(marker => marker.text === "费") || /\s费(\s|$)/.test(fixedText),
      };
    }).filter(row => row.appealId);
  }, APPEAL_SELECTORS, { timeoutMs: 60000 });
}

export async function readAppealPageMeta(page) {
  return await page.evaluate(() => {
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    const fullText = textOf(document.body);
    const totalText = Array.from(document.querySelectorAll(".el-pagination__total"))
      .map(textOf)
      .find(text => /共\s*\d+\s*条/.test(text)) ||
      fullText.match(/共\s*\d+\s*条/)?.[0] ||
      "";
    const pageTotal = Number(totalText.match(/\d+/)?.[0] || NaN);
    const pageSizeText = Array.from(document.querySelectorAll(".el-pagination .el-input__inner,input"))
      .map(el => el.value || textOf(el))
      .find(text => /\d+\s*条\/页/.test(String(text))) ||
      Array.from(document.querySelectorAll(".el-pagination")).map(textOf).join(" ").match(/\d+\s*条\/页/)?.[0] ||
      "";
    const pageSize = Number(String(pageSizeText).match(/\d+/)?.[0] || NaN);
    return {
      pageTotal: Number.isFinite(pageTotal) ? pageTotal : null,
      pageSize: Number.isFinite(pageSize) ? pageSize : null,
      totalText,
      pageSizeText: String(pageSizeText || ""),
      url: location.href,
    };
  }, null, { timeoutMs: 60000 });
}

export function chooseBestAppealPageSize(totalCount, options = {}) {
  const sizes = (options.pageSizeOptions || DEFAULT_APPEAL_PAGE_SIZE_OPTIONS)
    .map(Number)
    .filter(size => Number.isFinite(size) && size > 0)
    .sort((a, b) => a - b);
  if (!sizes.length) return null;
  const total = Number(totalCount);
  if (!Number.isFinite(total) || total <= 0) return null;
  return sizes.find(size => total <= size) || sizes[sizes.length - 1];
}

export async function getAppealPageSizeOptions(page, options = {}) {
  const parsed = await page.evaluate((fallbackOptions) => {
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    const texts = [
      ...Array.from(document.querySelectorAll(".el-select-dropdown, .el-pagination")).map(textOf),
      textOf(document.body).match(/\d+\s*条\/页/g)?.join(" ") || "",
    ];
    const sizes = [];
    for (const text of texts) {
      for (const match of String(text || "").matchAll(/(\d+)\s*条\/页/g)) {
        sizes.push(Number(match[1]));
      }
    }
    return [...new Set(sizes.filter(Number.isFinite))].sort((a, b) => a - b);
  }, options.pageSizeOptions || DEFAULT_APPEAL_PAGE_SIZE_OPTIONS, { timeoutMs: options.timeoutMs ?? 60000 });
  return parsed.length ? parsed : [...DEFAULT_APPEAL_PAGE_SIZE_OPTIONS];
}

async function getAppealPageSizeSelectCenter(page, options = {}) {
  return await page.evaluate(() => {
    const visible = el => {
      const rect = el?.getBoundingClientRect?.();
      if (!rect) return false;
      const style = getComputedStyle(el);
      return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none" &&
        rect.bottom >= 0 && rect.top <= window.innerHeight && rect.right >= 0 && rect.left <= window.innerWidth;
    };
    const candidates = Array.from(document.querySelectorAll([
      ".el-pagination .el-select",
      ".el-pagination .el-input",
      ".el-pagination .el-input__inner",
      ".el-pagination input",
    ].join(",")));
    const element = candidates.find(visible);
    const rect = element?.getBoundingClientRect();
    return rect ? {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      tag: element.tagName,
      className: String(element.className || ""),
    } : null;
  }, null, { timeoutMs: options.timeoutMs ?? 60000 });
}

async function getVisiblePageSizeOptionCenter(page, pageSize, options = {}) {
  return await page.evaluate((targetText) => {
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    const visible = el => {
      const rect = el?.getBoundingClientRect?.();
      if (!rect) return false;
      const style = getComputedStyle(el);
      return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none" &&
        rect.bottom >= 0 && rect.top <= window.innerHeight && rect.right >= 0 && rect.left <= window.innerWidth;
    };
    const options = Array.from(document.querySelectorAll(".el-select-dropdown__item, .el-select-dropdown li, .el-popper li"));
    const element = options.find(item => visible(item) && textOf(item) === targetText);
    const rect = element?.getBoundingClientRect();
    return rect ? {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      text: textOf(element),
      tag: element.tagName,
      className: String(element.className || ""),
    } : null;
  }, `${pageSize}条/页`, { timeoutMs: options.timeoutMs ?? 60000 });
}

export async function setAppealPageSize(tab, page, pageSize, options = {}) {
  if (!tab?.cua) throw new Error("Chrome tab with CUA controls is required");
  if (!page) throw new Error("Playwright page handle is required");
  const target = Number(pageSize);
  if (!Number.isFinite(target) || target <= 0) throw new Error(`Invalid appeal page size: ${pageSize}`);
  const before = await readAppealPageMeta(page);
  const availableOptions = await getAppealPageSizeOptions(page, options);
  if (!availableOptions.includes(target)) {
    throw new Error(`Appeal page size ${target} is not available; options=${availableOptions.join(",")}`);
  }
  if (before.pageSize === target) {
    return { changed: false, before, after: before, target, availableOptions, reason: "already-selected" };
  }

  const selectCenter = await getAppealPageSizeSelectCenter(page, options);
  if (!selectCenter) throw new Error("Appeal page size selector was not found");
  await safeCuaClick(tab, page, selectCenter, { ...options, pauseMs: options.pageSizeDropdownPauseMs ?? 500 });

  let optionCenter = null;
  const optionTimeoutMs = options.pageSizeOptionTimeoutMs ?? 6000;
  const started = Date.now();
  while (Date.now() - started < optionTimeoutMs && !optionCenter) {
    optionCenter = await getVisiblePageSizeOptionCenter(page, target, options);
    if (!optionCenter) await pause(page, options.pageSizeOptionPollMs ?? 250);
  }
  if (!optionCenter) throw new Error(`Appeal page size option ${target}条/页 did not become visible`);

  await safeCuaClick(tab, page, optionCenter, { ...options, pauseMs: options.pageSizeChangePauseMs ?? 1800 });
  const after = await readAppealPageMeta(page);
  if (after.pageSize !== target && options.throwOnPageSizeMismatch !== false) {
    throw new Error(`Appeal page size did not change to ${target}; current=${after.pageSize || after.pageSizeText}`);
  }
  return { changed: after.pageSize === target, before, after, target, availableOptions, selectCenter, optionCenter };
}

export async function ensureOptimalAppealPageSize(tab, page, options = {}) {
  const before = await readAppealPageMeta(page);
  const availableOptions = await getAppealPageSizeOptions(page, options);
  const target = chooseBestAppealPageSize(before.pageTotal, { pageSizeOptions: availableOptions });
  if (!target) return { changed: false, before, after: before, target: null, availableOptions, reason: "unknown-total" };
  if (before.pageSize === target) {
    return { changed: false, before, after: before, target, availableOptions, reason: "already-optimal" };
  }
  return await setAppealPageSize(tab, page, target, { ...options, pageSizeOptions: availableOptions });
}

export async function prepareAppealListForProcessing(tab, page = tab?.playwright, options = {}) {
  if (!page) throw new Error("Playwright page handle is required");
  const step = options.writeStatus === false ? null : await recordAppealRunStep("准备申诉列表处理页", {}, options);
  try {
    let pageSizeResult = null;
    if (options.ensurePageSize !== false) {
      pageSizeResult = await ensureOptimalAppealPageSize(tab, page, options);
    }
    const currentAppeals = await readCurrentUnprocessedAppeals(tab, page, {
      ...options,
      limit: options.limit ?? pageSizeResult?.after?.pageSize ?? pageSizeResult?.target,
      apiLimit: options.apiLimit ?? pageSizeResult?.after?.pageSize ?? pageSizeResult?.target,
    });
    if (step) {
      await step.finish({
        currentStep: "申诉列表处理页准备完成",
        pageTotal: currentAppeals.pageTotal,
        currentPageCount: currentAppeals.currentPageCount,
        currentAppealIds: currentAppeals.ids,
        pageSizeSelection: pageSizeResult,
        apiScopeWarning: currentAppeals.apiSupplement?.scope?.reason || "",
        errorReason: currentAppeals.apiSupplement?.error || "",
      });
    }
    return { page, pageSizeResult, currentAppeals };
  } catch (error) {
    if (step) {
      await step.finish({
        currentStep: "申诉列表处理页准备失败",
        errorReason: String(error?.message || error),
      });
    }
    throw error;
  }
}

export function assessAppealListApiScope({ apiTotal, pageTotal, currentPageCount, requestLimit } = {}, options = {}) {
  const normalizedApiTotal = Number(apiTotal);
  const normalizedPageTotal = Number(pageTotal);
  const normalizedCurrentCount = Number(currentPageCount);
  const normalizedLimit = Number(requestLimit);
  const hasApiTotal = Number.isFinite(normalizedApiTotal);
  const hasPageTotal = Number.isFinite(normalizedPageTotal);
  const hasCurrentCount = Number.isFinite(normalizedCurrentCount);
  const hasLimit = Number.isFinite(normalizedLimit) && normalizedLimit > 0;
  const expectedCount = hasPageTotal
    ? normalizedPageTotal
    : (hasCurrentCount && (!hasLimit || normalizedCurrentCount < normalizedLimit) ? normalizedCurrentCount : null);
  const absoluteTolerance = Number(options.apiTotalMismatchAbsoluteTolerance ?? 0);
  const ratioTolerance = Number(options.apiTotalMismatchRatioTolerance ?? 1);

  let mismatch = false;
  let reason = "";
  if (!hasApiTotal) {
    reason = "API did not expose total count";
  } else if (expectedCount !== null) {
    const diff = Math.abs(normalizedApiTotal - expectedCount);
    const ratio = Math.max(normalizedApiTotal, expectedCount) / Math.max(1, Math.min(normalizedApiTotal, expectedCount));
    mismatch = diff > absoluteTolerance && ratio >= ratioTolerance;
    if (mismatch) {
      reason = `appeal_list total ${normalizedApiTotal} differs from DOM unprocessed count ${expectedCount}; API is likely missing current filters`;
    }
  } else if (hasCurrentCount && normalizedApiTotal > normalizedCurrentCount * Number(options.obviousMismatchRatio ?? 5)) {
    mismatch = true;
    reason = `appeal_list total ${normalizedApiTotal} is much larger than current DOM page count ${normalizedCurrentCount}; API is likely missing current filters`;
  }

  const allowMatchedIdSupplement = options.allowUnscopedApiMatchedIdSupplement !== false;
  const apiSafeForMatchedIdSupplement = !mismatch || allowMatchedIdSupplement;
  const apiSupplementMode = mismatch
    ? (apiSafeForMatchedIdSupplement ? "dom-matched-only" : "disabled-api-total-mismatch")
    : "scoped-or-dom-matched";

  return {
    checkedAt: new Date().toISOString(),
    apiTotal: hasApiTotal ? normalizedApiTotal : null,
    pageTotal: hasPageTotal ? normalizedPageTotal : null,
    currentPageCount: hasCurrentCount ? normalizedCurrentCount : null,
    requestLimit: hasLimit ? normalizedLimit : null,
    expectedCount,
    mismatch,
    reason,
    apiSupplementMode,
    currentDomIsTrustedScope: true,
    apiDirectClassificationAllowed: false,
    apiSafeForMatchedIdSupplement,
  };
}

export async function readCurrentUnprocessedAppeals(tab, page, options = {}) {
  if (!page) throw new Error("Playwright page handle is required");
  const step = options.writeStatus === false ? null : await recordAppealRunStep("读取当前页面未处理申诉", {}, options);
  try {
    const rows = await extractAppealRows(page);
    const pageMeta = await readAppealPageMeta(page);
    const ids = rows.map(row => String(row.appealId)).filter(Boolean);
    const idSet = new Set(ids);
    let apiSupplement = {
      requested: false,
      total: null,
      fetchedCount: 0,
      matchedCount: 0,
      missingIds: ids,
      scope: null,
      error: "",
    };
    const apiRowsById = new Map();
    const uidByAppealId = new Map();

    if (tab && options.includeApiSupplement !== false) {
      try {
        const apiList = await readAppealListViaApi(tab, {
          ...options,
          page: options.apiPage ?? 1,
          limit: options.apiLimit ?? options.limit ?? pageMeta.pageSize ?? 300,
          filters: options.filters || {},
        });
        const scope = assessAppealListApiScope({
          apiTotal: apiList.total,
          pageTotal: pageMeta.pageTotal,
          currentPageCount: rows.length,
          requestLimit: apiList.requestBody?.limit,
        }, options);
        if (scope.apiSafeForMatchedIdSupplement) {
          for (const apiRow of apiList.rows || []) {
            const appealId = ensureStringId(apiRow?.id ?? apiRow?.appealId);
            if (!appealId || !idSet.has(appealId)) continue;
            apiRowsById.set(appealId, apiRow);
            if (apiRow?.uid !== undefined && apiRow?.uid !== null) uidByAppealId.set(appealId, apiRow.uid);
          }
        }
        apiSupplement = {
          requested: true,
          requestBody: apiList.requestBody,
          total: apiList.total ?? null,
          fetchedCount: apiList.rows.length,
          matchedCount: apiRowsById.size,
          missingIds: ids.filter(id => !apiRowsById.has(id)),
          scope,
          error: "",
        };
      } catch (error) {
        apiSupplement = {
          ...apiSupplement,
          requested: true,
          error: String(error?.message || error),
          scope: assessAppealListApiScope({
            apiTotal: null,
            pageTotal: pageMeta.pageTotal,
            currentPageCount: rows.length,
            requestLimit: options.apiLimit ?? options.limit ?? pageMeta.pageSize ?? 300,
          }, options),
        };
      }
    }

    const enrichedRows = rows.map(row => {
      const apiRow = apiRowsById.get(String(row.appealId));
      return {
        ...row,
        uid: apiRow?.uid ?? row.uid ?? null,
        apiSupplemented: !!apiRow,
        apiRow: apiRow || null,
      };
    });

    const result = {
      generatedAt: new Date().toISOString(),
      trustedSource: "current-page-dom",
      pageTotal: pageMeta.pageTotal,
      pageSize: pageMeta.pageSize,
      currentPageCount: rows.length,
      ids,
      rows: enrichedRows,
      pageMeta,
      apiSupplement,
      uidByAppealId,
      rowsById: new Map(enrichedRows.map(row => [String(row.appealId), row])),
      apiDirectClassificationAllowed: false,
      classificationRows: enrichedRows,
    };

    if (options.cache) {
      Object.assign(options.cache, {
        cacheKey: `current-dom:${ids.join(",")}`,
        fetchedAt: Date.now(),
        rows: enrichedRows,
        rowsById: result.rowsById,
        uidByAppealId,
        total: pageMeta.pageTotal ?? rows.length,
        apiScope: apiSupplement.scope,
      });
    }

    if (step) {
      await step.finish({
        currentStep: "当前页面未处理申诉读取完成",
        pageTotal: pageMeta.pageTotal ?? rows.length,
        currentPageCount: rows.length,
        currentAppealIds: ids,
        apiScopeWarning: apiSupplement.scope?.reason || "",
        errorReason: apiSupplement.error || "",
      });
    }
    return result;
  } catch (error) {
    if (step) {
      await step.finish({
        currentStep: "当前页面未处理申诉读取失败",
        errorReason: String(error?.message || error),
      });
    }
    throw error;
  }
}

export function parseBanDetails(row) {
  const combined = `${row?.fixedText || ""} ${row?.bodyText || ""}`;
  const banTimeMatch = combined.match(/\b20\d{2}-\d{2}-\d{2}\s+\d{2}:\d{2}:\d{2}\b/);
  const reasonMatch = combined.match(/\{\s*"reason"\s*:\s*"([^"]*)"\s*\}/);
  return {
    banTime: banTimeMatch?.[0] || "",
    banYear: banTimeMatch ? Number(banTimeMatch[0].slice(0, 4)) : null,
    banReason: reasonMatch?.[1] || "",
    combined,
  };
}

export function isRedBanMarker(row) {
  return (row?.markers || []).some(marker => {
    if (marker.text !== "封") return false;
    const bg = String(marker.backgroundColor || "").toLowerCase();
    const cls = String(marker.className || "").toLowerCase();
    return bg.includes("255, 0, 0") || (cls.includes("danger") && !cls.includes("danger1"));
  });
}

export function isPinkBanMarker(row) {
  return (row?.markers || []).some(marker => {
    if (marker.text !== "封") return false;
    const bg = String(marker.backgroundColor || "").toLowerCase();
    const cls = String(marker.className || "").toLowerCase();
    const rgb = bg.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
    const red = rgb ? Number(rgb[1]) : null;
    const green = rgb ? Number(rgb[2]) : null;
    const blue = rgb ? Number(rgb[3]) : null;
    const looksPinkRgb = red === 255 && green !== null && green <= 120 && blue !== null && blue >= 100;
    return bg.includes("pink") || cls.includes("pink") || cls.includes("danger1") || looksPinkRgb;
  });
}

export function buildTableEvidence(row) {
  const details = parseBanDetails(row);
  return {
    ...row,
    ...details,
    hasRedBanMarker: isRedBanMarker(row),
    hasPinkBanMarker: isPinkBanMarker(row),
    markerSummary: (row?.markers || []).map(marker => `${marker.text}:${marker.backgroundColor}:${marker.className}`).join(" | "),
  };
}

export function classifyTableOnlyRows(rows) {
  const groups = {
    category1: [],
    category2: [],
    category3: [],
    category4: [],
    category5: [],
    category6: [],
    category7Candidates: [],
    category8Candidates: [],
    category9Candidates: [],
    ambiguous: [],
  };

  for (const row of rows) {
    const evidence = buildTableEvidence(row);
    const banRemark = evidence.combined;

    if (!row.hasBanMarker) groups.category1.push(row);
    if (row.hasBlackMarker) groups.category5.push(row);
    if (row.hasFeeMarker || banRemark.includes("合买代开")) groups.category6.push(row);
    if (banRemark.includes("账号注销")) groups.category3.push(row);
    if (evidence.hasPinkBanMarker) groups.category4.push(row);
    if (evidence.hasRedBanMarker && banRemark.includes("发布联系方式") && row.level >= 1 && row.level <= 19 && evidence.banYear !== null && evidence.banYear < 2025) {
      groups.category2.push(row);
    }
    if (/批量操作|操作/.test(banRemark) && /[:：]\s*[A-Za-z]+/.test(banRemark)) {
      groups.category7Candidates.push(row);
    }
    if (/设备风险|行为异常|ip异常|IP异常/.test(banRemark)) {
      groups.category8Candidates.push(row);
    }
    if (evidence.hasRedBanMarker && evidence.banYear === 2025 && banRemark.includes("发布联系方式") &&
      !row.hasBlackMarker && !row.hasFeeMarker && !banRemark.includes("合买代开") && !/设备风险|行为异常|ip异常|IP异常/.test(banRemark)) {
      groups.category9Candidates.push(row);
    }
  }

  return groups;
}

export function classifyRowsForAutoSubmit(rows, options = {}) {
  const include = new Set(options.includeCategories || ["category1", "category2", "category3", "category4", "category5", "category6"]);
  const priority = options.priority || ["category5", "category6", "category3", "category2", "category4", "category1"];
  const categories = {
    category1: [],
    category2: [],
    category3: [],
    category4: [],
    category5: [],
    category6: [],
  };
  const actionGroups = {
    category1: [],
    category2: [],
    category3: [],
    category4: [],
    category5or6: [],
  };
  const conflicts = [];
  const skipped = [];

  for (const row of rows) {
    const evidence = buildTableEvidence(row);
    const matches = {
      category1: !evidence.hasBanMarker,
      category2: evidence.hasRedBanMarker && evidence.level >= 1 && evidence.level <= 19 && evidence.banYear !== null && evidence.banYear < 2025 && evidence.combined.includes("发布联系方式"),
      category3: evidence.combined.includes("账号注销"),
      category4: evidence.hasPinkBanMarker,
      category5: evidence.hasBlackMarker,
      category6: evidence.hasFeeMarker || evidence.combined.includes("合买代开"),
    };
    const matchedCategories = Object.entries(matches)
      .filter(([category, matched]) => matched && include.has(category))
      .map(([category]) => category);

    for (const category of matchedCategories) categories[category].push(evidence);

    if (!matchedCategories.length) {
      skipped.push(evidence);
      continue;
    }
    if (matchedCategories.length > 1) conflicts.push({ appealId: evidence.appealId, matches: matchedCategories, evidence });

    const selectedCategory = priority.find(category => matchedCategories.includes(category));
    if (selectedCategory === "category5" || selectedCategory === "category6") actionGroups.category5or6.push(evidence);
    else if (selectedCategory) actionGroups[selectedCategory].push(evidence);
  }

  return { categories, actionGroups, conflicts, skipped };
}

export function shouldUseSubagentForTableOnlyReview(classification, options = {}) {
  if (options.force) return true;
  if (classification?.conflicts?.length) return true;
  const rowCount = Object.values(classification?.categories || {}).reduce((sum, rows) => sum + rows.length, 0);
  return rowCount > (options.maxLocalCandidateRows ?? 300);
}

export function classifyTrackEvidenceCandidates(rows, options = {}) {
  const include = new Set(options.includeCategories || ["category7", "category8"]);
  const category7 = [];
  const category8 = [];
  const conflicts = [];
  const skipped = [];

  for (const row of rows) {
    const evidence = buildTableEvidence(row);
    const matches = {
      category7: /批量操作|操作/.test(evidence.combined) && /[:：]\s*[A-Za-z]+/.test(evidence.combined),
      category8: /设备风险|行为异常|ip异常|IP异常/.test(evidence.combined),
    };
    const matched = Object.entries(matches)
      .filter(([category, ok]) => ok && include.has(category))
      .map(([category]) => category);

    if (matched.includes("category7")) category7.push({ ...evidence, trackCategory: "category7", trackConfig: TRACK_EVIDENCE_CONFIGS.category7 });
    if (matched.includes("category8")) category8.push({ ...evidence, trackCategory: "category8", trackConfig: TRACK_EVIDENCE_CONFIGS.category8 });
    if (!matched.length) skipped.push(evidence);
    if (matched.length > 1) conflicts.push({ appealId: evidence.appealId, matches: matched, evidence });
  }

  return {
    category7,
    category8,
    combined: [...category7, ...category8],
    conflicts,
    skipped,
  };
}

function getUnixTimestamp(value) {
  if (value === undefined || value === null || value === "") return null;
  if (value instanceof Date) return Math.floor(value.getTime() / 1000);
  const number = Number(value);
  if (Number.isFinite(number)) return number > 100000000000 ? Math.floor(number / 1000) : Math.floor(number);
  const parsed = Date.parse(String(value).replace(/-/g, "/"));
  return Number.isNaN(parsed) ? null : Math.floor(parsed / 1000);
}

function getAppealRowExtra(row) {
  return parseMaybeJson(row?.extra || row?.appealListBanExtra);
}

function reasonContainsPublishedContact(row) {
  const extra = getAppealRowExtra(row);
  return String(extra?.reason || row?.banReason || row?.combined || row?.extra || "").includes("发布联系方式");
}

function normalizeAppealApiRowForCategory9(row = {}) {
  const banTime = getUnixTimestamp(row.ban_time ?? row.banTime);
  const member = row.member || {};
  return {
    appealId: ensureStringId(row.id ?? row.appealId),
    uid: row.uid ?? member.uid ?? null,
    nick: row.nick || member.name || member.nickname || "",
    level: Number(row.level ?? member.level ?? NaN),
    banTime,
    banTimeText: row.banTimeText || (banTime ? unixTimeText(banTime) : ""),
    banMessage: row.ban_message ?? row.banMessage ?? "",
    appealReason: row.reason ?? row.appealReason ?? "",
    extra: row.extra ?? "",
    banOperateId: row.ban_operate_id ?? row.banOperateId ?? null,
    banOperateName: row.ban_operate_name ?? row.banOperateName ?? "",
    memberBanned: row.memberBanned ?? member.banned ?? null,
    memberStatus: row.memberStatus ?? member.status ?? null,
    apiRow: row,
  };
}

export function normalizeAppealRowForCategory9(row = {}) {
  if (row?.fixedText || row?.bodyText || row?.markers) {
    const evidence = buildTableEvidence(row);
    return {
      ...evidence,
      appealId: ensureStringId(evidence.appealId),
      uid: evidence.uid ?? evidence.apiRow?.uid ?? null,
      level: Number(evidence.level),
      banTime: getUnixTimestamp(evidence.banTime),
      banTimeText: evidence.banTime || "",
      banMessage: evidence.banMessage ?? evidence.ban_message ?? "",
      appealReason: evidence.appealReason ?? evidence.reason ?? "",
      extra: evidence.extra ?? "",
      hasLongBanMarker: evidence.hasRedBanMarker,
      longBanMarkerInferred: false,
    };
  }
  const normalized = normalizeAppealApiRowForCategory9(row);
  return {
    ...normalized,
    hasLongBanMarker: normalized.memberBanned === 1,
    longBanMarkerInferred: true,
    banYear: normalized.banTime ? Number(unixTimeText(normalized.banTime).slice(0, 4)) : null,
    combined: [
      normalized.banMessage,
      normalized.appealReason,
      normalized.extra,
    ].filter(Boolean).join(" "),
    hasBlackMarker: false,
    hasFeeMarker: false,
  };
}

export function classifyCategory9Candidates(rows, options = {}) {
  const category9 = [];
  const excludedByPriority = [];
  const skipped = [];
  const allowApiLongBanInference = options.allowApiLongBanInference !== false;

  for (const row of rows || []) {
    const evidence = normalizeAppealRowForCategory9(row);
    const banTimestamp = evidence.banTime || getUnixTimestamp(evidence.banTimeText);
    const banYear = banTimestamp ? Number(unixTimeText(banTimestamp).slice(0, 4)) : evidence.banYear;
    const longBanOk = evidence.hasLongBanMarker || (allowApiLongBanInference && evidence.longBanMarkerInferred && evidence.memberBanned === 1);
    const lowerPriorityBlocked = evidence.hasBlackMarker ||
      evidence.hasFeeMarker ||
      /合买代开/.test(evidence.combined || "") ||
      /设备风险|行为异常|ip异常|IP异常/.test(evidence.combined || "");
    const baseMatch = longBanOk && banYear === 2025 && reasonContainsPublishedContact(evidence);

    const candidate = {
      ...evidence,
      banTime: banTimestamp,
      banTimeText: banTimestamp ? unixTimeText(banTimestamp) : evidence.banTimeText || "",
      banYear,
      category: "category9",
      categoryName: "第九类：2025发布联系方式长封用户",
      candidateWarnings: evidence.longBanMarkerInferred ? ["long-ban marker inferred from API member.banned; prefer DOM red marker when available"] : [],
    };

    if (baseMatch && !lowerPriorityBlocked) category9.push(candidate);
    else if (baseMatch && lowerPriorityBlocked) excludedByPriority.push(candidate);
    else skipped.push(candidate);
  }

  return { category9, excludedByPriority, skipped };
}

function normalizeCategory9Text(text) {
  return String(text || "")
    .replace(/\s+/g, "")
    .replace(/[Ｑｑ]/g, "q")
    .replace(/[Ｖｖ]/g, "v")
    .replace(/[＋]/g, "+")
    .toLowerCase();
}

function collectTextSnippets(value, snippets = []) {
  if (value === undefined || value === null) return snippets;
  if (typeof value === "string" || typeof value === "number") {
    const text = String(value).trim();
    if (text) snippets.push(text);
    return snippets;
  }
  if (Array.isArray(value)) {
    value.forEach(item => collectTextSnippets(item, snippets));
    return snippets;
  }
  if (typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (/avatar|url|logo|path|image|img/i.test(key) && typeof item === "string") continue;
      collectTextSnippets(item, snippets);
    }
  }
  return snippets;
}

function uniqueLimitedStrings(values, limit = 20, maxLength = 280) {
  const seen = new Set();
  const output = [];
  for (const value of values || []) {
    const text = String(value || "").replace(/\s+/g, " ").trim();
    if (!text || seen.has(text)) continue;
    seen.add(text);
    output.push(text.slice(0, maxLength));
    if (output.length >= limit) break;
  }
  return output;
}

export function classifyCategory9ContactContent(input, options = {}) {
  const texts = Array.isArray(input) ? input : collectTextSnippets(input);
  const snippets = uniqueLimitedStrings(texts, options.limit ?? 30);
  const combined = snippets.join("\n");
  const normalized = normalizeCategory9Text(combined);
  const recordText = String(options.recordText ?? "").trim();
  const recordIsEmpty = !recordText;
  const directPhone = /(^|[^\d])1[3-9]\d{9}($|[^\d])/.test(combined);
  const chinesePhoneLike = /[零〇一二三四五六七八九壹贰叁肆伍陆柒捌玖幺妖洞拐勾吾伍呜物流儿尔凌陵]{6,}/.test(combined);
  const urlLike = /(https?:\/\/|www\.|[a-z0-9-]+\.(?:com|cn|net|top|vip|cc|io)\b)/i.test(combined);
  const qrLike = /二维码|扫码|qr码|QR码/i.test(combined);
  const standaloneQqNumber = snippets.some(text => /^[1-9]\d{4,9}$/.test(text));
  const qqLike = standaloneQqNumber ||
    /(qq|q群|扣扣|加扣|扣)[：:\s+]*[a-z0-9一二三四五六七八九零〇]{4,}|[1-9]\d{6,12}\s*\+?\s*q|q[一二三四五六七八九零〇]{4,}/i.test(combined);
  const wechatLike = /(微信|薇信|微|v信|vx|v\+|加v|加微|绿泡泡|公众号|wechat|❤️|❤|♥|🌏|地球)/i.test(combined);
  const rideCodeLike = /(上车|发车|车队|评论区看方向|找我|加我|联系我).{0,16}[a-z0-9]{3,}/i.test(combined) ||
    /[a-z0-9]{3,}.{0,16}(上车|发车|车队|找我|加我|联系我)/i.test(combined);
  const explicitText = chinesePhoneLike || urlLike || qrLike || qqLike || wechatLike || rideCodeLike;
  const suspicious = /疑似联系方式|similar_keywords|含有疑似|点他[a-z0-9]{2,}|[a-z]{3,}\d{2,}|[a-z]\+?[a-z0-9]{4,}/i.test(combined);
  const hitTypes = [];
  if (directPhone) hitTypes.push("direct-phone");
  if (chinesePhoneLike) hitTypes.push("encoded-phone");
  if (urlLike) hitTypes.push("url");
  if (qrLike) hitTypes.push("qr-code");
  if (qqLike) hitTypes.push("qq/group");
  if (wechatLike) hitTypes.push("wechat/public-account");
  if (rideCodeLike) hitTypes.push("ride-code");

  if (directPhone) {
    return {
      classification: "明确联系方式",
      autoClassifiable: "人工复核",
      directPhone: true,
      contactTypes: hitTypes,
      recordIsEmpty,
      snippets,
      reason: "检测到直接11位手机号，按规则需人工复核",
    };
  }
  if (explicitText) {
    return {
      classification: "明确联系方式",
      autoClassifiable: "是",
      directPhone: false,
      contactTypes: hitTypes,
      recordIsEmpty,
      snippets,
      reason: "检测到可明确识别的联系方式或联系方式暗语",
    };
  }
  if (suspicious) {
    return {
      classification: "疑似联系方式",
      autoClassifiable: "人工复核",
      directPhone: false,
      contactTypes: ["suspicious"],
      recordIsEmpty,
      snippets,
      reason: "仅检测到疑似联系方式线索",
    };
  }
  return {
    classification: recordIsEmpty && !snippets.length ? "违规记录为空" : "未发布联系方式",
    autoClassifiable: recordIsEmpty && !snippets.length ? "人工复核" : "否",
    directPhone: false,
    contactTypes: [],
    recordIsEmpty,
    snippets,
    reason: recordIsEmpty && !snippets.length ? "违规记录为空且未采集到补充内容" : "未检测到联系方式",
  };
}

function banSourceLabel(source) {
  const key = Number(source);
  return BAN_SOURCE_LABELS[key] || String(source ?? "");
}

function sanitizeEvidenceExtra(extra) {
  const parsed = parseMaybeJson(extra);
  const images = [];
  collectImageRefs(parsed, images);
  return {
    reason: parsed.reason || "",
    post_id: parsed.post_id || null,
    comment_id: parsed.comment_id || null,
    intelligence_id: parsed.intelligence_id || parsed.article_id || null,
    mod_content: parsed.mod_content || parsed?.bot_info?.mod_content || "",
    botReason: parsed?.bot_info?.output?.text?.reason || parsed?.bot_info?.output?.text?.similar_keywords || null,
    images,
  };
}

function collectImageRefs(value, images = []) {
  if (!value) return images;
  if (Array.isArray(value)) {
    value.forEach(item => collectImageRefs(item, images));
    return images;
  }
  if (typeof value === "object") {
    if (value.url || value.src) {
      images.push({
        url: value.url || value.src,
        name: value.name || "",
        width: value.width || null,
        height: value.height || null,
        mime_type: value.mime_type || value.mime || "",
      });
    }
    for (const item of Object.values(value)) collectImageRefs(item, images);
  }
  return images;
}

function sanitizeBanLogRow(row = {}) {
  return {
    id: row.id ?? null,
    uid: row.uid ?? null,
    type: row.type ?? null,
    source: row.source ?? null,
    sourceLabel: banSourceLabel(row.source),
    created_at: getUnixTimestamp(row.created_at),
    created_at_text: row.created_at ? unixTimeText(row.created_at) : "",
    message: row.message || "",
    message_num: row.message_num ?? null,
    remark: row.remark || "",
    extra: sanitizeEvidenceExtra(row.extra || row.remark),
    persist_time: row.persist_time ?? null,
    operate_id: row.operate_id ?? null,
    operate_name: row.operate_name ?? "",
  };
}

function chooseMainLongBanRecord(rows = [], candidate = {}) {
  const longBanRows = rows
    .filter(row => Number(row.type) === 1)
    .map(sanitizeBanLogRow)
    .sort((a, b) => Number(b.created_at || 0) - Number(a.created_at || 0));
  const banTime = getUnixTimestamp(candidate.banTime ?? candidate.ban_time);
  if (!longBanRows.length) return { mainRecord: null, longBanRows, warnings: ["no long-ban rows found"] };

  const exact = banTime
    ? longBanRows.find(row => Math.abs(Number(row.created_at || 0) - banTime) <= 2)
    : null;
  if (exact) return { mainRecord: exact, longBanRows, warnings: [] };

  const nearest = banTime
    ? [...longBanRows].sort((a, b) => Math.abs(Number(a.created_at || 0) - banTime) - Math.abs(Number(b.created_at || 0) - banTime))[0]
    : longBanRows[0];
  return {
    mainRecord: nearest,
    longBanRows,
    warnings: banTime ? [`appeal ban_time did not exactly match bans_log_list; nearest=${nearest?.created_at_text || nearest?.created_at}`] : ["appeal ban_time missing; used latest long-ban row"],
  };
}

export function summarizeCategory9BanLogs(rows = [], candidate = {}) {
  const { mainRecord, longBanRows, warnings } = chooseMainLongBanRecord(rows, candidate);
  return {
    uid: candidate.uid ?? mainRecord?.uid ?? null,
    longBanCount: longBanRows.length,
    mainRecord,
    mainSource: mainRecord?.source ?? null,
    mainSourceLabel: mainRecord?.sourceLabel || "",
    mainOperateId: mainRecord?.operate_id ?? null,
    mainOperateName: mainRecord?.operate_name || "",
    mainOperatorIsZero: Number(mainRecord?.operate_id) === 0 || String(mainRecord?.operate_name || "").includes("（0）") || String(mainRecord?.operate_name || "").includes("(0)"),
    longBanRows,
    warnings,
  };
}

function uniqueDeviceEvidence(devices = []) {
  const byDevice = new Map();
  for (const item of devices || []) {
    const deviceId = String(item?.device_id || item?.device || "").trim();
    if (!deviceId) continue;
    const count = Number(item?.count ?? item?.user_count ?? item?.uid_count);
    const previous = byDevice.get(deviceId);
    const merged = {
      ...previous,
      ...item,
      device: deviceId,
      device_id: deviceId,
      count: Number.isFinite(count) ? Math.max(Number(previous?.count ?? 0), count) : previous?.count ?? null,
      user_count: Number.isFinite(count) ? Math.max(Number(previous?.user_count ?? 0), count) : previous?.user_count ?? null,
      dateSpanDays: Number.isFinite(Number(item?.dateSpanDays)) ? Math.max(Number(previous?.dateSpanDays ?? 0), Number(item.dateSpanDays)) : previous?.dateSpanDays ?? item?.dateSpanDays ?? null,
    };
    byDevice.set(deviceId, merged);
  }
  return [...byDevice.values()];
}

export function summarizeCategory9DeviceEvidence(trackEvidence = {}) {
  const devices = uniqueDeviceEvidence(trackEvidence.devices || []);
  const counts = devices.map(device => Number(device.count ?? device.user_count)).filter(Number.isFinite);
  const errors = [...(trackEvidence.errors || [])];
  const invalid = !!errors.length || !devices.length || counts.length !== devices.length;
  return {
    dateRange: trackEvidence.dateRange || "近半年",
    devices,
    deviceCount: devices.length,
    maxAccountCount: counts.length ? Math.max(...counts) : null,
    minAccountCount: counts.length ? Math.min(...counts) : null,
    allCountsEqualOne: counts.length > 0 && counts.every(count => count === 1),
    allCountsLessOrEqualOne: counts.length > 0 && counts.every(count => count <= 1),
    allCountsLessOrEqualThree: counts.length > 0 && counts.every(count => count <= 3),
    anyCountGreaterThanOne: counts.some(count => count > 1),
    anyCountGreaterThanThree: counts.some(count => count > 3),
    anyCountGreaterOrEqualTwo: counts.some(count => count >= 2),
    invalid,
    errors,
  };
}

function sanitizeContentRow(row = {}, metadata = {}) {
  const createdAt = getUnixTimestamp(row.created_at ?? row.createdAt ?? row.publish_at);
  const banTime = getUnixTimestamp(metadata.banTime);
  const extra = sanitizeEvidenceExtra(row.extra);
  return {
    source: metadata.source || "",
    id: row.id ?? row.post_id ?? row.comment_id ?? null,
    post_id: row.post_id ?? null,
    uid: row.uid ?? row.member?.uid ?? metadata.uid ?? null,
    title: row.title || "",
    content: row.content || row.message || row.content_compiled || "",
    created_at: createdAt,
    created_at_text: createdAt ? unixTimeText(createdAt) : "",
    deleted: row.deleted ?? null,
    hidden: row.hidden ?? null,
    extra,
    images: extra.images,
    deltaSeconds: createdAt && banTime ? Math.abs(createdAt - banTime) : null,
  };
}

async function safeReadCategory9ListEndpoint(tab, endpoint, payload, options = {}) {
  try {
    const response = await postReadOnlyAdminGatewayJson(tab, endpoint, payload, {
      ...options,
      throwOnHttpError: false,
    });
    const ok = response.ok && response.json?.code === 0 && Array.isArray(response.json.data);
    return {
      ok,
      status: response.status,
      code: response.json?.code,
      total: response.json?.total ?? null,
      data: ok ? response.json.data : [],
      error: ok ? "" : (response.json?.msg || `status=${response.status} code=${response.json?.code}`),
    };
  } catch (error) {
    return {
      ok: false,
      status: null,
      code: null,
      total: null,
      data: [],
      error: String(error?.message || error),
    };
  }
}

export async function collectCategory9NearbyContentViaApi(tab, { uid, banTime } = {}, options = {}) {
  if (!uid) return { rows: [], errors: ["uid is required for nearby content evidence"] };
  const limit = Math.max(1, Number(options.contentLimit ?? 20));
  const nearestCount = Math.max(1, Number(options.nearestCount ?? 10));
  const payloads = [
    {
      source: "社区帖子",
      endpoint: APPEAL_READONLY_API_ENDPOINTS.groupPostListV2,
      payload: { page: 1, limit, search_cond: { member_id: uid } },
    },
    {
      source: "社区评论",
      endpoint: APPEAL_READONLY_API_ENDPOINTS.groupCommentList,
      payload: { page: 1, limit, search_cond: { member_id: uid } },
    },
    {
      source: "社区评论2",
      endpoint: APPEAL_READONLY_API_ENDPOINTS.groupPostCommentList,
      payload: { page: 1, limit, search_cond: { member_id: uid } },
    },
    {
      source: "资讯",
      endpoint: APPEAL_READONLY_API_ENDPOINTS.intelligenceList,
      payload: { page: 1, limit, search_cond: { member_id: uid } },
    },
    {
      source: "资讯评论",
      endpoint: APPEAL_READONLY_API_ENDPOINTS.intelligenceCommentList,
      payload: { page: 1, limit, search_cond: { member_id: uid } },
    },
  ];

  const responses = await mapWithConcurrency(payloads, item => safeReadCategory9ListEndpoint(tab, item.endpoint, item.payload, options), {
    concurrency: options.contentConcurrency ?? 2,
    rateLimitMs: options.contentRateLimitMs ?? DEFAULT_API_RATE_LIMIT_MS,
  });

  const rows = [];
  const errors = [];
  responses.forEach((response, index) => {
    const meta = payloads[index];
    if (!response.ok) {
      errors.push(`${meta.source}: ${response.error}`);
      return;
    }
    for (const row of response.data || []) rows.push(sanitizeContentRow(row, { uid, banTime, source: meta.source }));
  });

  const sortedRows = rows
    .sort((a, b) => {
      const aDelta = Number.isFinite(a.deltaSeconds) ? a.deltaSeconds : Number.MAX_SAFE_INTEGER;
      const bDelta = Number.isFinite(b.deltaSeconds) ? b.deltaSeconds : Number.MAX_SAFE_INTEGER;
      return aDelta - bDelta;
    })
    .slice(0, nearestCount);

  return {
    uid,
    banTime: getUnixTimestamp(banTime),
    rows: sortedRows,
    totalRowsFetched: rows.length,
    endpointResults: responses.map((response, index) => ({
      source: payloads[index].source,
      ok: response.ok,
      total: response.total,
      error: response.error,
    })),
    errors,
  };
}

function category9ViolationTexts(candidate = {}, banSummary = {}, nearbyContent = {}) {
  const texts = [];
  if (candidate.banMessage) texts.push(candidate.banMessage);
  if (banSummary.mainRecord?.message) texts.push(banSummary.mainRecord.message);
  if (banSummary.mainRecord?.extra?.mod_content) texts.push(banSummary.mainRecord.extra.mod_content);
  for (const row of nearbyContent.rows || []) {
    texts.push(row.title, row.content);
    for (const image of row.images || []) texts.push(image.name, image.url);
  }
  return uniqueLimitedStrings(texts, 40, 500);
}

function category9ImageEvidence(banSummary = {}, nearbyContent = {}) {
  const images = [];
  for (const image of banSummary.mainRecord?.extra?.images || []) {
    images.push({ ...image, source: "主封禁记录" });
  }
  for (const row of nearbyContent.rows || []) {
    for (const image of row.images || []) images.push({ ...image, source: row.source || "", ownerId: row.id || null });
  }
  return images;
}

function category9EarlyManualReviewReason(banSummary = {}) {
  const source = Number(banSummary.mainSource);
  const sourceLabel = banSummary.mainSourceLabel || banSourceLabel(source);
  if (banSummary.mainOperatorIsZero && source === 4) {
    return `${sourceLabel}出现操作人为（0），按规则人工复核`;
  }
  if (banSummary.mainOperatorIsZero && (source === 1 || source === 3)) {
    return `${sourceLabel}出现操作人为（0），记录异常并人工复核`;
  }
  return "";
}

export async function collectOneCategory9EvidenceViaApi(tab, candidate, options = {}) {
  const appealId = ensureStringId(candidate?.appealId || candidate?.id);
  if (!appealId) throw new Error("appealId is required for category 9 evidence collection");
  const appealRow = options.rowsById?.get?.(appealId);
  const mergedCandidate = normalizeAppealRowForCategory9({
    ...(appealRow || {}),
    ...candidate,
    id: appealRow?.id ?? candidate?.id ?? appealId,
    appealId,
  });
  const uid = mergedCandidate.uid ?? options.uidByAppealId?.get?.(appealId) ?? appealRow?.uid;
  const base = { ...mergedCandidate, uid, appealId, category: "category9" };
  const errors = [];

  let banLogResult = { rows: [], total: 0 };
  try {
    banLogResult = await readBanLogListViaApi(tab, uid, options);
  } catch (error) {
    errors.push(`bans_log_list: ${String(error?.message || error)}`);
  }
  const banSummary = summarizeCategory9BanLogs(banLogResult.rows, base);
  const earlyManualReviewReason = options.category9EarlyManualReview !== false
    ? category9EarlyManualReviewReason(banSummary)
    : "";
  if (earlyManualReviewReason) {
    const textEvidence = category9ViolationTexts(base, banSummary, {});
    const imageEvidence = category9ImageEvidence(banSummary, {});
    let contentAssessment = classifyCategory9ContactContent(textEvidence, { recordText: base.banMessage || banSummary.mainRecord?.message || "" });
    if (imageEvidence.length && contentAssessment.classification === "未发布联系方式" && options.imagesAlreadyChecked !== true) {
      contentAssessment = {
        ...contentAssessment,
        classification: "疑似联系方式",
        autoClassifiable: "人工复核",
        contactTypes: [...new Set([...(contentAssessment.contactTypes || []), "unchecked-image"])],
        reason: "存在未OCR/未视觉核验的图片证据，不能自动定性为未发布联系方式",
      };
    }
    return {
      ...base,
      source: banSummary.mainSource,
      sourceLabel: banSummary.mainSourceLabel,
      longBanCount: banSummary.longBanCount,
      mainRecord: banSummary.mainRecord,
      mainOperatorIsZero: banSummary.mainOperatorIsZero,
      banLogWarnings: banSummary.warnings,
      banLogs: banSummary.longBanRows,
      forcedManualReviewReason: earlyManualReviewReason,
      deviceSummary: { dateRange: "近半年", devices: [], deviceCount: 0, invalid: false, errors: [], skipped: true },
      trackEvidence: { category: "category9", devices: [], errors: [], skipped: true, reason: earlyManualReviewReason },
      nearbyContent: { rows: [], errors: [], skipped: true, reason: earlyManualReviewReason },
      imageEvidence,
      textEvidence,
      contentAssessment,
      errors,
    };
  }

  const trackEvidence = await collectOneTrackEvidenceViaApi(tab, {
    ...base,
    category: "category9",
    trackCategory: "category9",
  }, options);
  const deviceSummary = summarizeCategory9DeviceEvidence(trackEvidence);

  const source = banSummary.mainSource;
  const shouldCollectNearbyContent = options.collectNearbyContent === true ||
    [1, 3, 4].includes(Number(source)) ||
    (!base.banMessage && [1, 3, 4].includes(Number(source)));
  const nearbyContent = shouldCollectNearbyContent
    ? await collectCategory9NearbyContentViaApi(tab, { uid, banTime: base.banTime || banSummary.mainRecord?.created_at }, options)
    : { rows: [], errors: [] };

  const recordText = base.banMessage || banSummary.mainRecord?.message || "";
  const textEvidence = category9ViolationTexts(base, banSummary, nearbyContent);
  const imageEvidence = category9ImageEvidence(banSummary, nearbyContent);
  let contentAssessment = classifyCategory9ContactContent(textEvidence, { recordText });
  if (imageEvidence.length && contentAssessment.classification === "未发布联系方式" && options.imagesAlreadyChecked !== true) {
    contentAssessment = {
      ...contentAssessment,
      classification: "疑似联系方式",
      autoClassifiable: "人工复核",
      contactTypes: [...new Set([...(contentAssessment.contactTypes || []), "unchecked-image"])],
      reason: "存在未OCR/未视觉核验的图片证据，不能自动定性为未发布联系方式",
    };
  }

  return {
    ...base,
    source,
    sourceLabel: banSummary.mainSourceLabel,
    longBanCount: banSummary.longBanCount,
    mainRecord: banSummary.mainRecord,
    mainOperatorIsZero: banSummary.mainOperatorIsZero,
    banLogWarnings: banSummary.warnings,
    banLogs: banSummary.longBanRows,
    deviceSummary,
    trackEvidence,
    nearbyContent,
    imageEvidence,
    textEvidence,
    contentAssessment,
    errors: [...errors, ...(trackEvidence.errors || []), ...(nearbyContent.errors || [])],
  };
}

export async function collectCategory9EvidenceBatchViaApi(tab, candidates, options = {}) {
  const cache = await getAppealUidMapViaApi(tab, options);
  let input = candidates?.length ? candidates : null;
  if (!input && options.currentAppeals?.rows?.length) {
    input = classifyCategory9Candidates(options.currentAppeals.rows, { allowApiLongBanInference: false }).category9;
  }
  if (!input && options.allowApiCandidateSource === true && (cache.apiScope?.mismatch === false || options.allowUnverifiedApiCandidateSource === true)) {
    input = classifyCategory9Candidates(cache.rows || [], { allowApiLongBanInference: true }).category9;
  }
  if (!input) {
    throw new Error("Category 9 evidence collection requires DOM-scoped candidates/currentAppeals; unscoped appeal_list API rows cannot be used as the candidate source");
  }
  const results = await mapWithConcurrency(input || [], candidate => collectOneCategory9EvidenceViaApi(tab, candidate, {
    ...options,
    rowsById: cache.rowsById,
    uidByAppealId: cache.uidByAppealId,
  }), {
    concurrency: options.concurrency ?? DEFAULT_API_CONCURRENCY,
    rateLimitMs: options.rateLimitMs ?? DEFAULT_API_RATE_LIMIT_MS,
  });
  return {
    generatedAt: new Date().toISOString(),
    total: results.length,
    uidCache: {
      fromCache: cache.fromCache,
      fetchedAt: cache.fetchedAt,
      total: cache.total,
      size: cache.uidByAppealId?.size || 0,
    },
    results,
  };
}

function parseDateLike(value) {
  const text = String(value || "").trim();
  if (!text) return null;
  const normalized = text.length === 10 ? `${text} 00:00:00` : text;
  const timestamp = Date.parse(normalized.replace(/-/g, "/"));
  return Number.isNaN(timestamp) ? null : new Date(timestamp);
}

function dateSpanDays(dateTexts) {
  const timestamps = [...new Set(dateTexts || [])]
    .map(text => parseDateLike(text)?.getTime())
    .filter(value => Number.isFinite(value))
    .sort((a, b) => a - b);
  if (timestamps.length < 2) return null;
  return Math.round((timestamps[timestamps.length - 1] - timestamps[0]) / 86400000);
}

function usefulDeviceSection(panelText) {
  const text = String(panelText || "");
  const marker = "设备ID(最近25个)";
  if (!text.includes(marker)) return text;
  return text.split(marker).slice(1).join(marker);
}

export function parseTrackEvidenceFromPanelText(panelText, metadata = {}) {
  const rawText = String(panelText || "");
  const deviceSection = usefulDeviceSection(rawText);
  const byDevice = new Map();
  const devicePattern = /([A-Za-z0-9_-]{8,})\s*(?:[（(]\s*(\d+)\s*[）)])?/g;
  const datePattern = /\b20\d{2}-\d{2}-\d{2}(?:\s+\d{2}:\d{2}:\d{2})?\b/g;

  for (const match of deviceSection.matchAll(devicePattern)) {
    const device = match[1];
    if (/^20\d{2}-\d{2}-\d{2}/.test(device)) continue;
    if (/^\d{1,3}(?:_\d{1,3}){3}$/.test(device)) continue;

    const context = deviceSection.slice(Math.max(0, match.index - 120), Math.min(deviceSection.length, match.index + 220));
    const dates = context.match(datePattern) || [];
    const count = match[2] ? Number(match[2]) : 1;
    const previous = byDevice.get(device);
    const mergedDates = [...new Set([...(previous?.dates || []), ...dates])];
    const candidate = {
      device,
      count: Math.max(previous?.count || 0, count),
      dates: mergedDates,
      dateSpanDays: dateSpanDays(mergedDates),
      context: context.replace(/\s+/g, " ").trim().slice(0, 260),
    };
    byDevice.set(device, candidate);
  }

  const ipAddresses = [...new Set(rawText.match(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g) || [])];
  return {
    appealId: metadata.appealId ? String(metadata.appealId) : "",
    category: metadata.category || metadata.trackCategory || "",
    dateRange: metadata.dateRange || "",
    rawTextLength: rawText.length,
    devices: [...byDevice.values()],
    ipAddresses,
  };
}

export function parseDeviceRowsFromPanelText(panelText) {
  return parseTrackEvidenceFromPanelText(panelText).devices.map(({ device, count }) => ({ device, count }));
}

function normalizeTrackEvidence(evidence) {
  if (typeof evidence?.panelText === "string") {
    return {
      ...evidence,
      ...parseTrackEvidenceFromPanelText(evidence.panelText, evidence),
    };
  }
  return {
    ...evidence,
    devices: Array.isArray(evidence?.devices) ? evidence.devices : [],
  };
}

export function judgeCategory7TrackEvidence(evidence) {
  const normalized = normalizeTrackEvidence({ ...evidence, category: "category7" });
  const devices = normalized.devices || [];
  const evidenceItems = devices.map(device => `${device.device}(${device.count ?? "?"})${device.dateSpanDays !== null && device.dateSpanDays !== undefined ? ` span=${device.dateSpanDays}d` : ""}`);

  if (!devices.length) {
    return {
      appealId: String(normalized.appealId || ""),
      category: "category7",
      decision: "manualReview",
      actionKey: null,
      action: "证据不足，需人工复核",
      evidence: evidenceItems,
      confidence: "low",
      needsManualReview: true,
      reason: "近一个月一机多人证据中未解析到设备ID",
    };
  }

  if (devices.some(device => Number(device.count) >= 3)) {
    return {
      appealId: String(normalized.appealId || ""),
      category: "category7",
      decision: "noHandle",
      actionKey: "category7NoHandle",
      action: "不处理 + 六十天 + 账户登录或行为异常",
      evidence: evidenceItems,
      confidence: "high",
      needsManualReview: false,
      reason: "存在设备ID下3个及以上账号",
    };
  }

  if (devices.some(device => device.dateSpanDays !== null && device.dateSpanDays !== undefined && device.dateSpanDays <= 2)) {
    return {
      appealId: String(normalized.appealId || ""),
      category: "category7",
      decision: "noHandle",
      actionKey: "category7NoHandle",
      action: "不处理 + 六十天 + 账户登录或行为异常",
      evidence: evidenceItems,
      confidence: "high",
      needsManualReview: false,
      reason: "存在设备起止时间跨度不超过2天",
    };
  }

  const missingSpan = devices.some(device => device.dateSpanDays === null || device.dateSpanDays === undefined);
  if (missingSpan) {
    return {
      appealId: String(normalized.appealId || ""),
      category: "category7",
      decision: "manualReview",
      actionKey: null,
      action: "证据不足，需人工复核",
      evidence: evidenceItems,
      confidence: "low",
      needsManualReview: true,
      reason: "设备账号数符合1-2，但缺少可判定的设备起止时间跨度",
    };
  }

  if (devices.every(device => Number(device.count) >= 1 && Number(device.count) <= 2 && Number(device.dateSpanDays) >= 3)) {
    return {
      appealId: String(normalized.appealId || ""),
      category: "category7",
      decision: "handle",
      actionKey: "category7Handle",
      action: "已处理 + 解封原因：封禁时间久远给予一次解封 + 回复：正常解封",
      evidence: evidenceItems,
      confidence: "high",
      needsManualReview: false,
      reason: "每个设备ID仅1-2个账号，且设备跨度大于等于3天",
    };
  }

  return {
    appealId: String(normalized.appealId || ""),
    category: "category7",
    decision: "manualReview",
    actionKey: null,
    action: "证据不足，需人工复核",
    evidence: evidenceItems,
    confidence: "low",
    needsManualReview: true,
    reason: "设备证据未满足自动处理或自动不处理的完整条件",
  };
}

export function judgeCategory8TrackEvidence(evidence) {
  const normalized = normalizeTrackEvidence({ ...evidence, category: "category8" });
  const devices = normalized.devices || [];
  const evidenceItems = devices.map(device => `${device.device}(${device.count ?? "?"})`);

  if (!devices.length) {
    return {
      appealId: String(normalized.appealId || ""),
      category: "category8",
      decision: "manualReview",
      actionKey: null,
      action: "证据不足，需人工复核",
      evidence: evidenceItems,
      confidence: "low",
      needsManualReview: true,
      reason: "近半年一机多人证据中未解析到设备ID",
    };
  }

  if (devices.some(device => Number(device.count) >= 2)) {
    return {
      appealId: String(normalized.appealId || ""),
      category: "category8",
      decision: "noHandle",
      actionKey: "category8NoHandle",
      action: "不处理 + 六十天 + 账户登录或行为异常",
      evidence: evidenceItems,
      confidence: "high",
      needsManualReview: false,
      reason: "近半年内存在设备ID下2个及以上账号",
    };
  }

  if (devices.every(device => Number(device.count) === 1)) {
    return {
      appealId: String(normalized.appealId || ""),
      category: "category8",
      decision: "handle",
      actionKey: "category8Handle",
      action: "已处理 + 解封原因：未发现设备异常，给予解封 + 回复：正常解封",
      evidence: evidenceItems,
      confidence: "high",
      needsManualReview: false,
      reason: "近半年内所有设备ID均仅1个账号",
    };
  }

  return {
    appealId: String(normalized.appealId || ""),
    category: "category8",
    decision: "manualReview",
    actionKey: null,
    action: "证据不足，需人工复核",
    evidence: evidenceItems,
    confidence: "low",
    needsManualReview: true,
    reason: "设备账号数缺失或无法判定",
  };
}

function category9Decision(evidence, { decision, actionKey, confidence = "high", reason, manual = false }) {
  const action = actionKey && CATEGORY_ACTIONS[actionKey]
    ? `${CATEGORY_ACTIONS[actionKey].result}${CATEGORY_ACTIONS[actionKey].interval ? ` + ${CATEGORY_ACTIONS[actionKey].interval}` : ""}${CATEGORY_ACTIONS[actionKey].reason ? ` + 解封原因：${CATEGORY_ACTIONS[actionKey].reason}` : ""}${CATEGORY_ACTIONS[actionKey].reply ? ` + 回复：${CATEGORY_ACTIONS[actionKey].reply}` : ""}`
    : "需人工复核";
  return {
    appealId: String(evidence?.appealId || ""),
    category: "category9",
    decision,
    actionKey: manual ? null : actionKey,
    action,
    evidence: [
      `来源=${evidence?.sourceLabel || banSourceLabel(evidence?.source)}`,
      `长封次数=${evidence?.longBanCount ?? "?"}`,
      `操作人${evidence?.mainOperatorIsZero ? "=（0）" : "非（0）"}`,
      `等级=${Number.isFinite(Number(evidence?.level)) ? Number(evidence.level) : "?"}`,
      ...(evidence?.deviceSummary?.devices || []).map(device => `${device.device || device.device_id}(${device.count ?? device.user_count ?? "?"})`),
      ...(evidence?.contentAssessment?.snippets || []).slice(0, 3),
    ].filter(Boolean),
    confidence,
    needsManualReview: manual,
    reason,
  };
}

export function judgeCategory9Evidence(evidence = {}) {
  const content = evidence.contentAssessment || classifyCategory9ContactContent(category9ViolationTexts(evidence, {
    mainRecord: evidence.mainRecord,
  }, evidence.nearbyContent || {}), { recordText: evidence.banMessage || evidence.mainRecord?.message || "" });
  const devices = evidence.deviceSummary || summarizeCategory9DeviceEvidence(evidence.trackEvidence || evidence);
  const source = Number(evidence.source ?? evidence.mainRecord?.source);
  const sourceLabel = evidence.sourceLabel || banSourceLabel(source);
  const longBanCount = Number(evidence.longBanCount ?? 0);
  const operatorZero = !!evidence.mainOperatorIsZero;
  const level = Number(evidence.level);
  const normalized = { ...evidence, contentAssessment: content, deviceSummary: devices, source, sourceLabel, longBanCount, mainOperatorIsZero: operatorZero };

  if (content.directPhone) {
    return category9Decision(normalized, {
      decision: "manualReview",
      manual: true,
      confidence: "high",
      reason: "直接11位手机号例外，需人工复核",
    });
  }
  if (normalized.forcedManualReviewReason) {
    return category9Decision(normalized, {
      decision: "manualReview",
      manual: true,
      confidence: "high",
      reason: normalized.forcedManualReviewReason,
    });
  }
  if (content.classification === "疑似联系方式" || content.autoClassifiable === "人工复核" && content.classification !== "违规记录为空") {
    return category9Decision(normalized, {
      decision: "manualReview",
      manual: true,
      confidence: "medium",
      reason: content.reason || "疑似联系方式需人工复核",
    });
  }
  if (devices.invalid) {
    return category9Decision(normalized, {
      decision: "manualReview",
      manual: true,
      confidence: "low",
      reason: `近半年设备证据异常：${(devices.errors || []).join("; ") || "无设备或账号数无法解析"}`,
    });
  }

  const isChatroom = source === 2;
  const isCommunityLike = source === 1 || source === 3 || source === 4;
  const explicitContact = content.classification === "明确联系方式";
  const emptyRecord = content.classification === "违规记录为空" || !!content.recordIsEmpty && !(evidence.banMessage || evidence.mainRecord?.message);
  const noContact = content.classification === "未发布联系方式";

  if (isChatroom) {
    if (explicitContact && !operatorZero) {
      if (longBanCount > 2) {
        return category9Decision(normalized, { decision: "noHandle", actionKey: "category9ContactNoHandle60", reason: "聊天室明确联系方式，长封次数大于2" });
      }
      if (longBanCount <= 2 && devices.allCountsEqualOne) {
        return category9Decision(normalized, { decision: "handle", actionKey: "category9TimeLongHandle", reason: "聊天室明确联系方式，长封次数<=2，近半年所有设备均1账号" });
      }
      if (longBanCount <= 2 && devices.anyCountGreaterOrEqualTwo && level < 20) {
        return category9Decision(normalized, { decision: "noHandle", actionKey: "category9ContactNoHandle60", reason: "聊天室明确联系方式，低等级且存在设备账号数>=2" });
      }
      if (longBanCount <= 2 && devices.anyCountGreaterOrEqualTwo && level >= 20) {
        return category9Decision(normalized, { decision: "noHandle", actionKey: "category9ContactNoHandle30", reason: "聊天室明确联系方式，高等级但存在设备账号数>=2" });
      }
    }

    if (explicitContact && operatorZero) {
      if (longBanCount <= 2 && devices.allCountsLessOrEqualThree) {
        return category9Decision(normalized, { decision: "handle", actionKey: "category9TimeLongHandle", reason: "聊天室明确联系方式，操作人为（0），长封次数<=2且所有设备<=3账号" });
      }
      return category9Decision(normalized, { decision: "noHandle", actionKey: "category9ContactNoHandle60", reason: "聊天室明确联系方式，操作人为（0），长封次数或设备风险不满足解封条件" });
    }

    if (emptyRecord && operatorZero) {
      if (longBanCount <= 2 && devices.allCountsLessOrEqualThree) {
        return category9Decision(normalized, { decision: "handle", actionKey: "category9LostRecordHandle", reason: "聊天室违规记录为空，操作人为（0），长封次数<=2且所有设备<=3账号" });
      }
      if (devices.anyCountGreaterThanThree) {
        return category9Decision(normalized, { decision: "noHandle", actionKey: "category9ContactNoHandle60", reason: "聊天室违规记录为空，操作人为（0），存在设备账号数>3" });
      }
      return category9Decision(normalized, { decision: "manualReview", manual: true, confidence: "medium", reason: "聊天室违规记录为空，操作人为（0），长封次数>2且无设备>3风险" });
    }

    if (emptyRecord && !operatorZero) {
      if (longBanCount > 3 || devices.anyCountGreaterThanThree) {
        return category9Decision(normalized, { decision: "noHandle", actionKey: "category9ContactNoHandle60", reason: "聊天室违规记录为空，操作人非（0），长封次数>3或设备>3" });
      }
      if (longBanCount <= 3 && devices.allCountsLessOrEqualThree) {
        return category9Decision(normalized, { decision: "handle", actionKey: "category9LostRecordHandle", reason: "聊天室违规记录为空，操作人非（0），长封次数<=3且所有设备<=3" });
      }
    }

    if (noContact) {
      return category9Decision(normalized, {
        decision: "handle",
        actionKey: operatorZero ? "category9MachineMistakeHandle" : "category9HumanMistakeHandle",
        reason: operatorZero ? "聊天室未发布联系方式，操作人为（0）" : "聊天室未发布联系方式，操作人非（0）",
      });
    }
  }

  if (isCommunityLike) {
    if (operatorZero) {
      return category9Decision(normalized, {
        decision: "manualReview",
        manual: true,
        confidence: "medium",
        reason: `${sourceLabel}出现操作人为（0），按规则记录异常并人工复核`,
      });
    }

    if (explicitContact) {
      if (devices.anyCountGreaterThanOne) {
        return category9Decision(normalized, { decision: "noHandle", actionKey: "category9ContactNoHandle30", reason: `${sourceLabel}明确联系方式，近半年任一设备账号数>1` });
      }
      if (longBanCount > 2 && devices.allCountsLessOrEqualOne) {
        return category9Decision(normalized, { decision: "noHandle", actionKey: "category9ContactNoHandle60", reason: `${sourceLabel}明确联系方式，长封次数>2且所有设备<=1账号` });
      }
      if (longBanCount <= 2 && devices.allCountsLessOrEqualOne) {
        return category9Decision(normalized, { decision: "handle", actionKey: "category9TimeLongHandle", reason: `${sourceLabel}明确联系方式，长封次数<=2且所有设备<=1账号` });
      }
    }

    if (noContact) {
      return category9Decision(normalized, { decision: "handle", actionKey: "category9NormalOnceHandle", reason: `${sourceLabel}封禁相关内容均未检测到联系方式` });
    }
  }

  return category9Decision(normalized, {
    decision: "manualReview",
    manual: true,
    confidence: "low",
    reason: "第九类证据未命中已定义的自动处理场景",
  });
}

export function judgeCategory9EvidenceBatch(evidenceItems = []) {
  return {
    category: "category9",
    results: (evidenceItems || []).map(item => judgeCategory9Evidence(item)),
  };
}

export function judgeTrackEvidence(evidence) {
  const category = evidence?.category || evidence?.trackCategory;
  if (category === "category7") return judgeCategory7TrackEvidence(evidence);
  if (category === "category8") return judgeCategory8TrackEvidence(evidence);
  if (category === "category9") return judgeCategory9Evidence(evidence);
  throw new Error(`Unsupported track evidence category: ${category}`);
}

export function groupTrackJudgmentsForSubmit(judgments) {
  const groups = {
    category7Handle: { action: CATEGORY_ACTIONS.category7Handle, ids: [], judgments: [] },
    category8Handle: { action: CATEGORY_ACTIONS.category8Handle, ids: [], judgments: [] },
    trackLoginAbnormalNoHandle: { action: CATEGORY_ACTIONS.category7NoHandle, ids: [], judgments: [] },
    manualReview: { action: null, ids: [], judgments: [] },
  };

  for (const judgment of judgments || []) {
    const appealId = String(judgment?.appealId || "");
    if (!appealId) continue;
    if (judgment.needsManualReview || !judgment.actionKey) {
      groups.manualReview.ids.push(appealId);
      groups.manualReview.judgments.push(judgment);
    } else if (judgment.actionKey === "category7Handle") {
      groups.category7Handle.ids.push(appealId);
      groups.category7Handle.judgments.push(judgment);
    } else if (judgment.actionKey === "category8Handle") {
      groups.category8Handle.ids.push(appealId);
      groups.category8Handle.judgments.push(judgment);
    } else if (judgment.actionKey === "category7NoHandle" || judgment.actionKey === "category8NoHandle") {
      groups.trackLoginAbnormalNoHandle.ids.push(appealId);
      groups.trackLoginAbnormalNoHandle.judgments.push(judgment);
    } else {
      groups.manualReview.ids.push(appealId);
      groups.manualReview.judgments.push({ ...judgment, needsManualReview: true, reason: `未知动作 ${judgment.actionKey}` });
    }
  }

  return groups;
}

export function buildTrackEvidenceSubagentPrompt({ category, evidence }) {
  return buildReadOnlySubagentPrompt({
    category,
    rules: TRACK_RULE_TEXT[category] || "",
    evidence,
  });
}

export function buildCategory9EvidenceSubagentPrompt({ evidence }) {
  return buildReadOnlySubagentPrompt({
    category: "category9",
    rules: CATEGORY9_RULE_TEXT,
    evidence,
  });
}

export function verifyTrackJudgmentResults(inputAppealIds, subagentResults) {
  const allowed = new Set((inputAppealIds || []).map(String));
  const badIds = [];
  const results = [];
  for (const item of subagentResults?.results || []) {
    const appealId = String(item?.appealId || "");
    if (!allowed.has(appealId)) badIds.push(appealId);
    else results.push(item);
  }
  return {
    ok: badIds.length === 0 && results.length <= allowed.size,
    badIds,
    results,
  };
}

export function verifyCategory9JudgmentResults(inputAppealIds, subagentResults) {
  const allowed = new Set((inputAppealIds || []).map(String));
  const validActionKeys = new Set([
    "category9TimeLongHandle",
    "category9LostRecordHandle",
    "category9HumanMistakeHandle",
    "category9MachineMistakeHandle",
    "category9NormalOnceHandle",
    "category9ContactNoHandle60",
    "category9ContactNoHandle30",
  ]);
  const badIds = [];
  const badActions = [];
  const results = [];
  for (const item of subagentResults?.results || []) {
    const appealId = String(item?.appealId || "");
    if (!allowed.has(appealId)) {
      badIds.push(appealId);
      continue;
    }
    if (!item.needsManualReview && item.actionKey && !validActionKeys.has(item.actionKey)) {
      badActions.push({ appealId, actionKey: item.actionKey });
      continue;
    }
    results.push(item);
  }
  return {
    ok: badIds.length === 0 && badActions.length === 0 && results.length <= allowed.size,
    badIds,
    badActions,
    results,
  };
}

export function groupCategory9JudgmentsForSubmit(judgments) {
  const groups = {
    category9TimeLongHandle: { action: CATEGORY_ACTIONS.category9TimeLongHandle, ids: [], judgments: [] },
    category9LostRecordHandle: { action: CATEGORY_ACTIONS.category9LostRecordHandle, ids: [], judgments: [] },
    category9HumanMistakeHandle: { action: CATEGORY_ACTIONS.category9HumanMistakeHandle, ids: [], judgments: [] },
    category9MachineMistakeHandle: { action: CATEGORY_ACTIONS.category9MachineMistakeHandle, ids: [], judgments: [] },
    category9NormalOnceHandle: { action: CATEGORY_ACTIONS.category9NormalOnceHandle, ids: [], judgments: [] },
    category9ContactNoHandle60: { action: CATEGORY_ACTIONS.category9ContactNoHandle60, ids: [], judgments: [] },
    category9ContactNoHandle30: { action: CATEGORY_ACTIONS.category9ContactNoHandle30, ids: [], judgments: [] },
    manualReview: { action: null, ids: [], judgments: [] },
  };

  for (const judgment of judgments || []) {
    const appealId = String(judgment?.appealId || "");
    if (!appealId) continue;
    if (judgment.needsManualReview || !judgment.actionKey || !groups[judgment.actionKey]) {
      groups.manualReview.ids.push(appealId);
      groups.manualReview.judgments.push(judgment);
      continue;
    }
    groups[judgment.actionKey].ids.push(appealId);
    groups[judgment.actionKey].judgments.push(judgment);
  }

  return groups;
}

export function buildReadOnlySubagentPrompt({ category, rules, evidence }) {
  return [
    "You are doing read-only judgment for Leisu appeal records.",
    "Do not open Chrome. Do not click UI. Do not submit forms. Do not mutate external state.",
    "Use only the JSON evidence and rule text below.",
    "Return JSON with category, results, appealId, decision, action, evidence, confidence, and needsManualReview.",
    "",
    `Category: ${category}`,
    "",
    "Rules:",
    rules,
    "",
    "Evidence JSON:",
    JSON.stringify(evidence, null, 2),
  ].join("\n");
}

export function verifySubagentResults(inputAppealIds, subagentResults) {
  const allowed = new Set(inputAppealIds);
  const badIds = [];
  const results = [];
  for (const item of subagentResults?.results || []) {
    if (!allowed.has(item.appealId)) badIds.push(item.appealId);
    else results.push(item);
  }
  return {
    ok: badIds.length === 0 && results.length <= allowed.size,
    badIds,
    results,
  };
}

async function pause(page, ms = DEFAULT_UI_PAUSE_MS) {
  if (ms <= 0) return;
  if (typeof page?.waitForTimeout === "function") await page.waitForTimeout(ms);
  else await new Promise(resolve => setTimeout(resolve, ms));
}

export async function getSelectedAppealIds(page) {
  return await page.evaluate((selectors) => {
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    return Array.from(document.querySelectorAll(selectors.leftFixedRows))
      .filter(row => row.querySelector(selectors.checked))
      .map(row => textOf(row).match(/\b\d{5,}\b/)?.[0])
      .filter(Boolean);
  }, APPEAL_SELECTORS, { timeoutMs: 60000 });
}

export async function getCurrentAppealIds(page) {
  return await page.evaluate((selectors) => {
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    return Array.from(document.querySelectorAll(selectors.leftFixedRows))
      .map(row => textOf(row).match(/\b\d{5,}\b/)?.[0])
      .filter(Boolean);
  }, APPEAL_SELECTORS, { timeoutMs: 60000 });
}

export async function getAppealRowInfo(page, appealId) {
  return await page.evaluate(({ selectors, appealId }) => {
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    const rows = Array.from(document.querySelectorAll(selectors.leftFixedRows));
    const rowIndex = rows.findIndex(row => textOf(row).match(/\b\d{5,}\b/)?.[0] === String(appealId));
    const row = rows[rowIndex];
    const checkbox = row?.querySelector(selectors.checkbox);
    const checkboxRect = checkbox?.getBoundingClientRect();
    const rowRect = row?.getBoundingClientRect();
    const scroller = document.querySelector(selectors.bodyScroller);
    const scrollerRect = scroller?.getBoundingClientRect();
    return {
      appealId: String(appealId),
      rowIndex,
      rowText: textOf(row).slice(0, 200),
      selected: !!row?.querySelector(selectors.checked),
      scrollTop: scroller?.scrollTop || 0,
      rowRect: rowRect ? { top: rowRect.top, bottom: rowRect.bottom, height: rowRect.height } : null,
      scrollerRect: scrollerRect ? { top: scrollerRect.top, bottom: scrollerRect.bottom, height: scrollerRect.height } : null,
      checkboxCenter: checkboxRect ? {
        x: checkboxRect.left + checkboxRect.width / 2,
        y: checkboxRect.top + checkboxRect.height / 2,
        top: checkboxRect.top,
        bottom: checkboxRect.bottom,
      } : null,
    };
  }, { selectors: APPEAL_SELECTORS, appealId }, { timeoutMs: 60000 });
}

export async function readAppealRowIndexMap(page, appealIds = []) {
  return await page.evaluate(({ selectors, appealIds }) => {
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    const target = new Set((appealIds || []).map(String));
    const rows = Array.from(document.querySelectorAll(selectors.leftFixedRows));
    return rows.map((row, rowIndex) => {
      const appealId = textOf(row).match(/\b\d{5,}\b/)?.[0] || "";
      return { appealId, rowIndex, rowText: textOf(row).slice(0, 120) };
    }).filter(row => row.appealId && (!target.size || target.has(row.appealId)));
  }, { selectors: APPEAL_SELECTORS, appealIds }, { timeoutMs: 60000 });
}

export async function safeCuaScroll(tab, page, deltaY, options = {}) {
  const x = options.x ?? 1000;
  const y = options.y ?? 500;
  try {
    await tab.cua.scroll({ x, y, scrollY: Math.round(deltaY), scrollX: 0 });
  } catch {
    // Browser-control timeouts are verified through follow-up DOM state.
  }
  await pause(page, options.pauseMs ?? DEFAULT_UI_PAUSE_MS);
}

export async function safeCuaClick(tab, page, point, options = {}) {
  if (!point) throw new Error("Missing click point");
  try {
    await tab.cua.click({ x: Math.round(point.x), y: Math.round(point.y) });
  } catch {
    // Browser-control timeouts are verified through follow-up DOM state.
  }
  await pause(page, options.pauseMs ?? DEFAULT_UI_PAUSE_MS);
}

export async function scrollToAppealId(tab, page, appealId, options = {}) {
  const rowHeight = options.rowHeight ?? DEFAULT_ROW_HEIGHT_PX;
  let info = await getAppealRowInfo(page, appealId);
  if (info.rowIndex < 0) throw new Error(`Appeal ID not found on current page: ${appealId}`);

  const desiredTop = Math.max(0, Math.round(info.rowIndex * rowHeight - (options.viewportOffsetPx ?? 240)));
  const firstDelta = desiredTop - info.scrollTop;
  if (Math.abs(firstDelta) > 10) await safeCuaScroll(tab, page, firstDelta, options);

  info = await getAppealRowInfo(page, appealId);
  const top = info.scrollerRect?.top ?? 197;
  const bottom = info.scrollerRect?.bottom ?? 900;
  for (let attempt = 0; attempt < 5 && (!info.checkboxCenter || info.checkboxCenter.y < top + 30 || info.checkboxCenter.y > bottom - 30); attempt += 1) {
    const targetY = top + (bottom - top) / 2;
    const delta = Math.round((info.checkboxCenter?.y ?? bottom) - targetY);
    await safeCuaScroll(tab, page, delta, options);
    info = await getAppealRowInfo(page, appealId);
  }
  if (!info.checkboxCenter) throw new Error(`Appeal checkbox not found: ${appealId}`);
  return info;
}

export async function clearAppealSelection(tab, page, options = {}) {
  for (let guard = 0; guard < (options.maxPasses ?? 10); guard += 1) {
    const selected = await getSelectedAppealIds(page);
    if (!selected.length) return { cleared: true, selected: [] };
    for (const appealId of selected) {
      const info = await scrollToAppealId(tab, page, appealId, options);
      await safeCuaClick(tab, page, info.checkboxCenter, options);
    }
  }
  const remaining = await getSelectedAppealIds(page);
  if (remaining.length) throw new Error(`Unable to clear appeal selection: ${remaining.join(",")}`);
  return { cleared: true, selected: [] };
}

export async function selectAppealIdsFastDom(page, appealIds, options = {}) {
  const ids = [...new Set((appealIds || []).map(String))];
  if (!ids.length) throw new Error("No appeal IDs provided for fast DOM selection");

  const result = await page.evaluate(({ selectors, ids, clearFirst }) => {
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    const target = new Set(ids);
    const rows = Array.from(document.querySelectorAll(selectors.leftFixedRows));
    const rowById = new Map(rows.map(row => [textOf(row).match(/\b\d{5,}\b/)?.[0] || "", row]).filter(([id]) => id));
    const selectedFor = row => !!row?.querySelector(selectors.checked);
    const clickCheckbox = row => {
      const control = row?.querySelector("label.el-checkbox") ||
        row?.querySelector(".el-checkbox__inner") ||
        row?.querySelector("input[type=checkbox]");
      if (!control) return false;
      control.click();
      return true;
    };

    const clicked = [];
    const missing = ids.filter(id => !rowById.has(id));
    if (clearFirst) {
      for (const row of rows) {
        const appealId = textOf(row).match(/\b\d{5,}\b/)?.[0] || "";
        if (selectedFor(row) && (!appealId || !target.has(appealId))) {
          if (clickCheckbox(row)) clicked.push({ appealId, action: "clear" });
        }
      }
    }

    for (const id of ids) {
      const row = rowById.get(id);
      if (!row || selectedFor(row)) continue;
      if (clickCheckbox(row)) clicked.push({ appealId: id, action: "select" });
    }

    const selected = rows
      .filter(selectedFor)
      .map(row => textOf(row).match(/\b\d{5,}\b/)?.[0])
      .filter(Boolean);
    return { clicked, missing, selected };
  }, { selectors: APPEAL_SELECTORS, ids, clearFirst: options.clearFirst !== false }, { timeoutMs: options.fastDomTimeoutMs ?? 15000 });

  await pause(page, options.fastDomPauseMs ?? 150);
  const selected = await getSelectedAppealIds(page);
  return {
    ...result,
    selected,
    orderedIds: ids,
    method: "fast-dom",
    matched: sameSet(selected, ids),
  };
}

export async function selectAppealIdsFastCdp(tab, page, appealIds, options = {}) {
  const ids = [...new Set((appealIds || []).map(String))];
  if (!ids.length) throw new Error("No appeal IDs provided for fast CDP selection");

  const expression = `(() => {
    const selectors = ${JSON.stringify(APPEAL_SELECTORS)};
    const ids = ${JSON.stringify(ids)};
    const clearFirst = ${JSON.stringify(options.clearFirst !== false)};
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\\s+/g, " ").trim();
    const target = new Set(ids);
    const rows = Array.from(document.querySelectorAll(selectors.leftFixedRows));
    const rowById = new Map(rows.map(row => [textOf(row).match(/\\b\\d{5,}\\b/)?.[0] || "", row]).filter(([id]) => id));
    const selectedFor = row => !!row?.querySelector(selectors.checked);
    const clickCheckbox = row => {
      const control = row?.querySelector("label.el-checkbox") ||
        row?.querySelector(".el-checkbox__inner") ||
        row?.querySelector("input[type=checkbox]");
      if (!control || typeof control.click !== "function") return false;
      control.click();
      return true;
    };
    const clicked = [];
    const missing = ids.filter(id => !rowById.has(id));
    if (clearFirst) {
      for (const row of rows) {
        const appealId = textOf(row).match(/\\b\\d{5,}\\b/)?.[0] || "";
        if (selectedFor(row) && (!appealId || !target.has(appealId))) {
          if (clickCheckbox(row)) clicked.push({ appealId, action: "clear" });
        }
      }
    }
    for (const id of ids) {
      const row = rowById.get(id);
      if (!row || selectedFor(row)) continue;
      if (clickCheckbox(row)) clicked.push({ appealId: id, action: "select" });
    }
    const selected = rows
      .filter(selectedFor)
      .map(row => textOf(row).match(/\\b\\d{5,}\\b/)?.[0])
      .filter(Boolean);
    return JSON.stringify({ clicked, missing, selected });
  })()`;
  const result = await evaluateMainWorldJson(tab, expression, options);
  await pause(page, options.fastCdpPauseMs ?? 150);
  const selected = await getSelectedAppealIds(page);
  return {
    ...result,
    selected,
    orderedIds: ids,
    method: "fast-cdp",
    matched: sameSet(selected, ids),
  };
}

export async function selectAppealIds(tab, page, appealIds, options = {}) {
  const ids = [...new Set((appealIds || []).map(String))];
  if (!ids.length) throw new Error("No appeal IDs provided for selection");
  const fastSelectionErrors = [];
  if (options.fastCdpSelection !== false && tab?.capabilities?.get) {
    try {
      const fastCdpResult = await selectAppealIdsFastCdp(tab, page, ids, options);
      if (!fastCdpResult.missing.length && (options.requireExactSet === false || fastCdpResult.matched)) return fastCdpResult;
      fastSelectionErrors.push(`fast-cdp selected=${fastCdpResult.selected.join(",")} missing=${fastCdpResult.missing.join(",")}`);
      if (options.fastCdpOnly) {
        throw new Error(`Fast CDP selection failed; selected=${fastCdpResult.selected.join(",")} target=${ids.join(",")} missing=${fastCdpResult.missing.join(",")}`);
      }
    } catch (error) {
      fastSelectionErrors.push(`fast-cdp error=${error?.message || error}`);
      if (options.fastCdpOnly) throw error;
    }
  }
  if (options.fastDomSelection !== false) {
    try {
      const fastResult = await selectAppealIdsFastDom(page, ids, options);
      if (!fastResult.missing.length && (options.requireExactSet === false || fastResult.matched)) return fastResult;
      fastSelectionErrors.push(`fast-dom selected=${fastResult.selected.join(",")} missing=${fastResult.missing.join(",")}`);
      if (options.fastDomOnly) {
        throw new Error(`Fast DOM selection failed; selected=${fastResult.selected.join(",")} target=${ids.join(",")} missing=${fastResult.missing.join(",")}`);
      }
    } catch (error) {
      fastSelectionErrors.push(`fast-dom error=${error?.message || error}`);
      if (options.fastDomOnly) throw error;
    }
  }

  if (options.clearFirst !== false) await clearAppealSelection(tab, page, options);

  const rowMap = await readAppealRowIndexMap(page, ids);
  const present = new Set(rowMap.map(row => row.appealId));
  const missing = ids.filter(id => !present.has(id));
  if (missing.length) throw new Error(`Appeal IDs missing from current page: ${missing.join(",")}`);

  const orderedIds = [...ids].sort((a, b) => rowMap.find(row => row.appealId === a).rowIndex - rowMap.find(row => row.appealId === b).rowIndex);
  for (const appealId of orderedIds) {
    for (let attempt = 1; attempt <= (options.maxClickAttempts ?? 3); attempt += 1) {
      const selected = await getSelectedAppealIds(page);
      if (selected.includes(appealId)) break;
      const info = await scrollToAppealId(tab, page, appealId, options);
      await safeCuaClick(tab, page, info.checkboxCenter, options);
      const after = await getSelectedAppealIds(page);
      if (after.includes(appealId)) break;
      if (attempt === (options.maxClickAttempts ?? 3)) {
        throw new Error(`Failed to select appeal ID ${appealId}; selected=${after.join(",")}`);
      }
    }
  }

  const selected = await getSelectedAppealIds(page);
  if (options.requireExactSet !== false && !sameSet(selected, ids)) {
    const fastDetail = fastSelectionErrors.length ? ` fastSelection=${fastSelectionErrors.join(" | ")}` : "";
    throw new Error(`Selected appeal ID set mismatch; selected=${selected.join(",")} target=${ids.join(",")}${fastDetail}`);
  }
  return { selected, orderedIds, method: "cua", fastSelectionErrors };
}

export async function findVisibleCenter(page, { text, selector = "*", exact = true, activeDialog = false, last = false } = {}) {
  return await page.evaluate(({ selectors, text, selector, exact, activeDialog, last }) => {
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    const visible = el => {
      const rect = el?.getBoundingClientRect?.();
      if (!rect) return false;
      const style = getComputedStyle(el);
      return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none" &&
        rect.bottom >= 0 && rect.top <= window.innerHeight && rect.right >= 0 && rect.left <= window.innerWidth;
    };
    let root = document.body;
    if (activeDialog) {
      const dialogs = Array.from(document.querySelectorAll(selectors.activeDialog)).filter(visible);
      root = dialogs[dialogs.length - 1] || document.body;
    }
    const matches = Array.from(root.querySelectorAll(selector))
      .filter(visible)
      .filter(el => exact ? textOf(el) === text : textOf(el).includes(text));
    const element = last ? matches[matches.length - 1] : matches[0];
    const rect = element?.getBoundingClientRect();
    return rect ? {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      text: textOf(element),
      count: matches.length,
      tag: element.tagName,
      className: String(element.className || ""),
    } : null;
  }, { selectors: APPEAL_SELECTORS, text, selector, exact, activeDialog, last }, { timeoutMs: 60000 });
}

export async function waitForVisibleCenter(page, options = {}) {
  const timeoutMs = options.findTimeoutMs ?? options.visibleTextTimeoutMs ?? Math.min(options.timeoutMs ?? 12000, 12000);
  const pollMs = options.findPollMs ?? 250;
  const started = Date.now();
  let center = null;
  do {
    center = await findVisibleCenter(page, options);
    if (center) return center;
    await pause(page, pollMs);
  } while (Date.now() - started < timeoutMs);
  return null;
}

export async function clickVisibleText(tab, page, options) {
  const center = await waitForVisibleCenter(page, options);
  if (!center) throw new Error(`Visible element not found: ${JSON.stringify(options)}`);
  await safeCuaClick(tab, page, center, options);
  return center;
}

export async function tryClickVisibleText(tab, page, options) {
  const center = await findVisibleCenter(page, options);
  if (!center) return null;
  await safeCuaClick(tab, page, center, options);
  return center;
}

export async function getAppealRowUserCenter(page, appealId) {
  return await page.evaluate(({ selectors, appealId }) => {
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    const visible = el => {
      const rect = el?.getBoundingClientRect?.();
      if (!rect) return false;
      const style = getComputedStyle(el);
      return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none" &&
        rect.bottom >= 0 && rect.top <= window.innerHeight && rect.right >= 0 && rect.left <= window.innerWidth;
    };
    const rows = Array.from(document.querySelectorAll(selectors.leftFixedRows));
    const row = rows.find(item => textOf(item).match(/\b\d{5,}\b/)?.[0] === String(appealId));
    const user = row?.querySelector(".showInfo.user-name, .user-name");
    if (!user || !visible(user)) return null;
    const rect = user.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
      text: textOf(user),
      tag: user.tagName,
      className: String(user.className || ""),
    };
  }, { selectors: APPEAL_SELECTORS, appealId }, { timeoutMs: 60000 });
}

export async function openUserInfoPanelFromAppealRow(tab, page, appealId, options = {}) {
  await scrollToAppealId(tab, page, appealId, options);
  const center = await getAppealRowUserCenter(page, appealId);
  if (!center) throw new Error(`User nickname target not found for appeal ID ${appealId}`);
  await safeCuaClick(tab, page, center, options);
  await pause(page, options.panelOpenPauseMs ?? 1200);
  return center;
}

export async function getVisiblePageText(page, options = {}) {
  return await page.evaluate((maxChars) => {
    const visible = el => {
      const rect = el?.getBoundingClientRect?.();
      if (!rect) return false;
      const style = getComputedStyle(el);
      return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none";
    };
    const text = Array.from(document.querySelectorAll("body, .el-dialog, .el-drawer, .el-popover, .el-tooltip__popper, .el-table"))
      .filter(visible)
      .map(el => (el.innerText || el.textContent || "").replace(/\s+/g, " ").trim())
      .filter(Boolean)
      .join("\n");
    return text.slice(0, maxChars);
  }, options.maxChars ?? 20000, { timeoutMs: 60000 });
}

export async function closeUserInfoResidue(tab, page, options = {}) {
  const point = options.closePoint || { x: 30, y: 160 };
  try {
    await safeCuaClick(tab, page, point, { pauseMs: options.closePauseMs ?? DEFAULT_UI_PAUSE_MS });
  } catch {
    // Closing is best-effort; callers validate fresh panel state before trusting evidence.
  }
  try {
    await page.keyboard.press("Escape", { timeoutMs: options.timeoutMs ?? DEFAULT_BROWSER_STEP_TIMEOUT_MS });
  } catch {
    // Some browser surfaces do not expose keyboard control; the outside click usually closes popovers.
  }
  await pause(page, options.closePauseMs ?? DEFAULT_UI_PAUSE_MS);
}

export async function enterTrackOverview(tab, page, options = {}) {
  await clickVisibleText(tab, page, { selector: "*", text: "轨迹", exact: true, pauseMs: options.pauseMs ?? DEFAULT_UI_PAUSE_MS });
  await tryClickVisibleText(tab, page, { selector: "*", text: "概览", exact: true, pauseMs: options.pauseMs ?? DEFAULT_UI_PAUSE_MS });
}

export async function setTrackDateShortcut(tab, page, dateShortcut, options = {}) {
  if (!dateShortcut) return null;
  const shortcut = await tryClickVisibleText(tab, page, {
    selector: "button,span,li,div",
    text: dateShortcut,
    exact: true,
    pauseMs: options.pauseMs ?? DEFAULT_UI_PAUSE_MS,
  });
  if (!shortcut) return null;
  await tryClickVisibleText(tab, page, {
    selector: "button,span",
    text: "确定",
    exact: true,
    pauseMs: options.pauseMs ?? DEFAULT_UI_PAUSE_MS,
  });
  return shortcut;
}

export async function collectOneDeviceManySnapshot(tab, page, { appealId, category, dateShortcut, dateRange } = {}, options = {}) {
  if (!appealId) throw new Error("appealId is required for track evidence collection");
  const trackCategory = category || "category7";
  const config = TRACK_EVIDENCE_CONFIGS[trackCategory] || {};

  try {
    await openUserInfoPanelFromAppealRow(tab, page, appealId, options);
    await enterTrackOverview(tab, page, options);
    await setTrackDateShortcut(tab, page, dateShortcut ?? config.dateShortcut, options);
    await clickVisibleText(tab, page, {
      selector: "button,span,div",
      text: "一机多人",
      exact: true,
      pauseMs: options.afterOneDeviceClickPauseMs ?? 1500,
    });

    const panelText = await getVisiblePageText(page, options);
    const evidence = parseTrackEvidenceFromPanelText(panelText, {
      appealId,
      category: trackCategory,
      dateRange: dateRange || config.dateRange || "",
    });
    return { ...evidence, panelText };
  } finally {
    if (options.closeAfterCollect !== false) {
      await closeUserInfoResidue(tab, page, options);
    }
  }
}

export async function getActiveAppealDialogSnapshot(page) {
  return await page.evaluate((selectors) => {
    const textOf = el => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    const visible = el => {
      const rect = el?.getBoundingClientRect?.();
      if (!rect) return false;
      const style = getComputedStyle(el);
      return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none" &&
        rect.bottom >= 0 && rect.top <= window.innerHeight && rect.right >= 0 && rect.left <= window.innerWidth;
    };
    const dialogs = Array.from(document.querySelectorAll(selectors.activeDialog)).filter(visible);
    const dialog = dialogs[dialogs.length - 1];
    if (!dialog) return { open: false, ids: [], text: "", controls: [], textareaValues: [] };
    const dialogText = textOf(dialog);
    return {
      open: true,
      ids: dialogText.match(/\b\d{5,}\b/g) || [],
      text: dialogText.slice(0, 4000),
      textareaValues: Array.from(dialog.querySelectorAll("textarea")).map(textarea => textarea.value || ""),
      controls: Array.from(dialog.querySelectorAll("button,.el-tag,textarea,input,label"))
        .filter(visible)
        .map(control => ({ text: textOf(control), className: String(control.className || ""), value: control.value || "", tag: control.tagName })),
    };
  }, APPEAL_SELECTORS, { timeoutMs: 60000 });
}

export async function openAppealBatchDialog(tab, page, appealIds, options = {}) {
  await clickVisibleText(tab, page, {
    selector: "button",
    text: APPEAL_SELECTORS.batchButtonText,
    exact: true,
    pauseMs: options.pauseMs ?? DEFAULT_UI_PAUSE_MS,
  });
  let dialog = await getActiveAppealDialogSnapshot(page);
  for (let attempt = 0; attempt < 5 && !dialog.open; attempt += 1) {
    await pause(page, options.pauseMs ?? DEFAULT_UI_PAUSE_MS);
    dialog = await getActiveAppealDialogSnapshot(page);
  }
  if (!dialog.open) throw new Error("Batch appeal dialog did not open");
  if (!sameSet(dialog.ids, appealIds)) {
    throw new Error(`Batch dialog appeal IDs mismatch; dialog=${dialog.ids.join(",")} target=${appealIds.join(",")}`);
  }
  return dialog;
}

export async function fillActiveDialogTextarea(page, text, options = {}) {
  const dialog = page.locator(APPEAL_SELECTORS.activeDialog).filter({ hasText: "处理申诉" }).last();
  const textareas = dialog.locator("textarea");
  const count = await textareas.count();
  if (!count) throw new Error("No textarea found in active appeal dialog");
  const index = options.index ?? Math.max(0, count - 1 - (options.fromEnd ?? 0));
  try {
    await textareas.nth(index).fill(text, { timeoutMs: options.textareaFillTimeoutMs ?? 8000 });
  } catch (error) {
    if (!options.tab?.cua) throw error;
    const point = await page.evaluate(({ selectors, index }) => {
      const visible = el => {
        const rect = el?.getBoundingClientRect?.();
        if (!rect) return false;
        const style = getComputedStyle(el);
        return rect.width > 0 && rect.height > 0 && style.visibility !== "hidden" && style.display !== "none" &&
          rect.bottom >= 0 && rect.top <= window.innerHeight && rect.right >= 0 && rect.left <= window.innerWidth;
      };
      const dialogs = Array.from(document.querySelectorAll(selectors.activeDialog))
        .filter(dialog => visible(dialog) && /处理申诉/.test(dialog.innerText || dialog.textContent || ""));
      const dialog = dialogs[dialogs.length - 1];
      const textarea = Array.from(dialog?.querySelectorAll("textarea") || []).filter(visible)[index];
      const rect = textarea?.getBoundingClientRect();
      return rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : null;
    }, { selectors: APPEAL_SELECTORS, index }, { timeoutMs: options.timeoutMs ?? DEFAULT_BROWSER_STEP_TIMEOUT_MS });
    if (!point) throw error;
    await options.tab.cua.click({ x: Math.round(point.x), y: Math.round(point.y) });
    await pause(page, options.fastTextareaPauseMs ?? 150);
    await options.tab.cua.keypress({ keys: ["ControlOrMeta", "a"] });
    await options.tab.cua.keypress({ keys: ["Backspace"] });
    await options.tab.cua.type({ text });
    const values = await getActiveAppealDialogSnapshot(page);
    if (values.textareaValues?.[index] !== text) {
      throw new Error(`Textarea fallback failed; expected=${text} actual=${values.textareaValues?.[index] || ""}; original=${error?.message || error}`);
    }
  }
  await pause(page, options.pauseMs ?? DEFAULT_UI_PAUSE_MS);
}

export async function configureAppealDialog(tab, page, action, options = {}) {
  if (action.result) await clickVisibleText(tab, page, { activeDialog: true, selector: "button", text: action.result, exact: true, ...options });
  if (action.interval) await clickVisibleText(tab, page, { activeDialog: true, selector: ".el-tag,span", text: action.interval, exact: true, ...options });
  if (action.reason) await fillActiveDialogTextarea(page, action.reason, { index: 0, tab, ...options });
  if (action.reply) await clickVisibleText(tab, page, { activeDialog: true, selector: ".el-tag,span", text: action.reply, exact: true, ...options });
  if (action.manualReply) await fillActiveDialogTextarea(page, action.manualReply, { fromEnd: 0, tab, ...options });
  return await getActiveAppealDialogSnapshot(page);
}

export async function rescanAppealTargetsBeforeSubmit(page, appealIds, options = {}) {
  const ids = [...new Set((appealIds || []).map(String))];
  const currentIds = await getCurrentAppealIds(page);
  const present = ids.filter(id => currentIds.includes(id));
  const missing = ids.filter(id => !currentIds.includes(id));
  const snapshot = {
    checkedAt: new Date().toISOString(),
    currentCount: currentIds.length,
    targetCount: ids.length,
    present,
    missing,
    currentIds: options.includeCurrentIds ? currentIds : undefined,
  };
  if (missing.length && options.throwOnMissing !== false) {
    throw new Error(`Pre-submit rescan found missing appeal IDs: ${missing.join(",")}`);
  }
  return snapshot;
}

function normalizeAppealPayloadIds(appealIds = []) {
  return [...new Set((appealIds || []).map(String).filter(Boolean))]
    .map(id => {
      const numeric = Number(id);
      return Number.isSafeInteger(numeric) && String(numeric) === id ? numeric : id;
    });
}

function appealActionName(action = {}) {
  return `${action.result || ""}${action.interval ? `+${action.interval}` : ""}${action.reason ? `+${action.reason}` : ""}${action.reply ? `+${action.reply}` : ""}${action.manualReply ? "+手动回复" : ""}`;
}

export function computeAppealTimeLimitSeconds(interval, options = {}) {
  const now = options.now instanceof Date
    ? new Date(options.now.getTime())
    : new Date(options.now ?? Date.now());
  if (Number.isNaN(now.getTime())) throw new Error(`Invalid now value for appeal time limit: ${options.now}`);
  if (!interval) return Math.floor(now.getTime() / 1000);

  const intervalText = String(interval);
  const hourMatch = intervalText.match(/(\d+)\s*小时/);
  if (hourMatch) {
    return Math.floor((now.getTime() + Number(hourMatch[1]) * 60 * 60 * 1000) / 1000);
  }

  const days = APPEAL_INTERVAL_DAYS[intervalText];
  if (!Number.isFinite(days)) throw new Error(`Unsupported appeal interval: ${interval}`);
  const endOfToday = new Date(now.getTime());
  endOfToday.setHours(23, 59, 59, 0);
  return Math.floor((endOfToday.getTime() + days * 24 * 60 * 60 * 1000) / 1000);
}

export function resolveAppealReplyText(action = {}) {
  if (action.manualReply) return String(action.manualReply);
  if (!action.reply) return "";
  return APPEAL_REPLY_TEXTS[action.reply] || String(action.reply);
}

export function buildAppealUpdatePayload({ appealIds = [], action = {}, now } = {}) {
  const ids = normalizeAppealPayloadIds(appealIds);
  if (!ids.length) throw new Error("No appeal IDs provided for update_appeal payload");
  const result = APPEAL_RESULT_VALUES[action.result] ?? Number(action.result);
  if (result !== 1 && result !== 2) throw new Error(`Unsupported appeal result: ${action.result}`);

  const payload = {
    appeal_ids: ids,
    result,
    action: Array.isArray(action.action) ? action.action : [3],
    reason: action.reason || "",
    time_limit: 0,
    reply: resolveAppealReplyText(action),
  };

  if (result === 1) {
    if (!payload.reason) throw new Error("Handled appeal requires an unlock reason for update_appeal");
    payload.time_limit = action.interval ? computeAppealTimeLimitSeconds(action.interval, { now }) : 0;
  } else {
    payload.time_limit = computeAppealTimeLimitSeconds(action.interval || "", { now });
  }

  return payload;
}

export async function submitAppealBatch({ tab, page, appealIds, action, name, options = {} }) {
  if (!tab?.cua) throw new Error("Chrome tab with CUA controls is required");
  if (!page) throw new Error("Playwright page handle is required");
  const ids = [...new Set((appealIds || []).map(String))];
  if (!ids.length) throw new Error("No appeal IDs provided for batch submission");
  const started = Date.now();
  const actionName = name || `${action.result}${action.interval ? `+${action.interval}` : ""}${action.reply ? `+${action.reply}` : ""}`;
  if (options.writeStatus !== false) {
    await writeAppealRunStatus({
      currentStep: `提交批量处理：${actionName}`,
      errorReason: "",
    }, options);
  }

  try {
    const preflight = options.preSubmitRescan === false
      ? null
      : await rescanAppealTargetsBeforeSubmit(page, ids, options);
    await selectAppealIds(tab, page, ids, { ...options, clearFirst: true, requireExactSet: true });
    const modal = await openAppealBatchDialog(tab, page, ids, options);
    const preSubmit = await configureAppealDialog(tab, page, action, options);
    if (!sameSet(preSubmit.ids, ids)) {
      throw new Error(`Appeal IDs changed before submit; dialog=${preSubmit.ids.join(",")} target=${ids.join(",")}`);
    }

    await clickVisibleText(tab, page, {
      activeDialog: true,
      selector: "button",
      text: APPEAL_SELECTORS.confirmButtonText,
      exact: true,
      pauseMs: options.pauseMs ?? DEFAULT_UI_PAUSE_MS,
    });

    const postSubmitTimeoutMs = options.postSubmitTimeoutMs ?? 120000;
    const postStarted = Date.now();
    let post = null;
    while (Date.now() - postStarted < postSubmitTimeoutMs) {
      await pause(page, options.pollMs ?? 1000);
      const currentIds = await getCurrentAppealIds(page);
      const activeDialog = await getActiveAppealDialogSnapshot(page);
      const stillPresent = ids.filter(id => currentIds.includes(id));
      if (!stillPresent.length && !activeDialog.open) {
        post = { removed: true, stillPresent: [], remainingCount: currentIds.length };
        break;
      }
    }
    if (!post) {
      const currentIds = await getCurrentAppealIds(page);
      const activeDialog = await getActiveAppealDialogSnapshot(page);
      throw new Error(`Unable to verify submitted appeal IDs disappeared; stillPresent=${ids.filter(id => currentIds.includes(id)).join(",")} dialogOpen=${activeDialog.open}`);
    }

    const receipt = {
      action: actionName,
      ids,
      preflight,
      modalIds: modal.ids,
      preSubmit,
      post,
    };
    if (options.writeStatus !== false) {
      const latest = (await readAppealRunStatus(options)) || {};
      const timing = {
        step: `提交批量处理：${actionName}`,
        startedAt: new Date(started).toISOString(),
        finishedAt: new Date().toISOString(),
        elapsedMs: Date.now() - started,
      };
      await writeAppealRunStatus({
        currentStep: `提交完成：${actionName}`,
        submitResults: [...(latest.submitResults || []), receipt],
        timings: [...(latest.timings || []), timing],
        errorReason: "",
      }, options);
    }
    return receipt;
  } catch (error) {
    if (options.writeStatus !== false) {
      const latest = (await readAppealRunStatus(options)) || {};
      const timing = {
        step: `提交批量处理：${actionName}`,
        startedAt: new Date(started).toISOString(),
        finishedAt: new Date().toISOString(),
        elapsedMs: Date.now() - started,
        failed: true,
      };
      await writeAppealRunStatus({
        currentStep: `提交失败：${actionName}`,
        timings: [...(latest.timings || []), timing],
        errorReason: String(error?.message || error),
      }, options);
    }
    throw error;
  }
}

export async function submitAppealBatchViaApi({ tab, page, appealIds, action, name, options = {} }) {
  if (!tab) throw new Error("Chrome tab is required for appeal API submission");
  if (!page) throw new Error("Playwright page handle is required");
  const ids = [...new Set((appealIds || []).map(String))];
  if (!ids.length) throw new Error("No appeal IDs provided for API batch submission");
  const started = Date.now();
  const actionName = name || appealActionName(action);
  if (options.writeStatus !== false) {
    await writeAppealRunStatus({
      currentStep: `接口提交批量处理：${actionName}`,
      errorReason: "",
    }, options);
  }

  try {
    const preflight = options.preSubmitRescan === false
      ? null
      : await rescanAppealTargetsBeforeSubmit(page, ids, options);
    const payload = buildAppealUpdatePayload({ appealIds: ids, action, now: options.now });
    const payloadIds = payload.appeal_ids.map(String);
    if (!sameSet(payloadIds, ids)) {
      throw new Error(`API payload appeal IDs mismatch; payload=${payloadIds.join(",")} target=${ids.join(",")}`);
    }

    if (options.dryRun === true) {
      return {
        action: actionName,
        ids,
        preflight,
        modalIds: ids,
        modalCheckMode: "api-payload-dry-run",
        preSubmit: { mode: "api-payload-dry-run", ids, payload },
        apiResponse: { dryRun: true },
        post: null,
      };
    }

    const apiResponse = await postAppealMutationAdminGatewayJson(
      tab,
      APPEAL_MUTATION_API_ENDPOINTS.updateAppeal,
      payload,
      options,
    );
    if (apiResponse.json?.code !== 0) {
      throw new Error(`update_appeal returned non-zero code: ${JSON.stringify(apiResponse.json).slice(0, 500)}`);
    }

    const postSubmitTimeoutMs = options.postSubmitTimeoutMs ?? 120000;
    const postStarted = Date.now();
    let post = null;
    let reloaded = false;
    while (Date.now() - postStarted < postSubmitTimeoutMs) {
      await pause(page, options.pollMs ?? 1000);
      let currentIds = await getCurrentAppealIds(page);
      let stillPresent = ids.filter(id => currentIds.includes(id));
      if (!stillPresent.length) {
        post = { removed: true, stillPresent: [], remainingCount: currentIds.length, reloaded };
        break;
      }
      if (!reloaded && options.reloadAfterApiSubmit !== false) {
        await tab.reload();
        await page.waitForLoadState({ state: "domcontentloaded", timeoutMs: options.reloadTimeoutMs ?? 60000 }).catch(() => {});
        await pause(page, options.reloadPauseMs ?? 2000);
        reloaded = true;
        currentIds = await getCurrentAppealIds(page);
        stillPresent = ids.filter(id => currentIds.includes(id));
        if (!stillPresent.length) {
          post = { removed: true, stillPresent: [], remainingCount: currentIds.length, reloaded };
          break;
        }
      }
    }
    if (!post) {
      const currentIds = await getCurrentAppealIds(page);
      throw new Error(`Unable to verify API-submitted appeal IDs disappeared; stillPresent=${ids.filter(id => currentIds.includes(id)).join(",")}`);
    }

    const receipt = {
      action: actionName,
      ids,
      preflight,
      modalIds: ids,
      modalCheckMode: "api-payload",
      preSubmit: { mode: "api-payload", ids, payload },
      apiResponse,
      post,
    };
    if (options.writeStatus !== false) {
      const latest = (await readAppealRunStatus(options)) || {};
      const timing = {
        step: `接口提交批量处理：${actionName}`,
        startedAt: new Date(started).toISOString(),
        finishedAt: new Date().toISOString(),
        elapsedMs: Date.now() - started,
      };
      await writeAppealRunStatus({
        currentStep: `接口提交完成：${actionName}`,
        submitResults: [...(latest.submitResults || []), receipt],
        timings: [...(latest.timings || []), timing],
        errorReason: "",
      }, options);
    }
    return receipt;
  } catch (error) {
    if (options.writeStatus !== false) {
      const latest = (await readAppealRunStatus(options)) || {};
      const timing = {
        step: `接口提交批量处理：${actionName}`,
        startedAt: new Date(started).toISOString(),
        finishedAt: new Date().toISOString(),
        elapsedMs: Date.now() - started,
        failed: true,
      };
      await writeAppealRunStatus({
        currentStep: `接口提交失败：${actionName}`,
        timings: [...(latest.timings || []), timing],
        errorReason: String(error?.message || error),
      }, options);
    }
    throw error;
  }
}

function formatReceiptTime(value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return String(value || "");
  const pad = part => String(part).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
}

function normalizeReceiptBatch(receipt, options = {}) {
  const ids = [...new Set((receipt?.ids || receipt?.appealIds || []).map(String))];
  const modalIds = (receipt?.modalIds || receipt?.dialogIds || []).map(String);
  const modalMatched = modalIds.length ? sameSet(ids, modalIds) : !!receipt?.modalMatched;
  const postRemoved = receipt?.post?.removed === true || receipt?.removed === true;
  const stillPresent = receipt?.post?.stillPresent || receipt?.stillPresent || [];
  return {
    category: receipt?.category || receipt?.categoryName || receipt?.groupName || options.defaultCategory || "自动化申诉处理",
    handling: receipt?.handling || receipt?.handlingAction || receipt?.action || options.defaultHandling || "",
    ids,
    count: ids.length,
    modalCheck: modalMatched ? "一致" : "不一致",
    postCheck: postRemoved && !stillPresent.length ? "已从未处理列表消失" : `仍存在：${stillPresent.join("、")}`,
    note: receipt?.note || receipt?.remark || (postRemoved ? "已完成" : "需复核"),
  };
}

export function buildAppealReceiptWorkbookRows({ receipts = [], runAt = new Date() } = {}) {
  const runAtText = formatReceiptTime(runAt);
  const batches = (receipts || []).map(receipt => normalizeReceiptBatch(receipt));
  const summaryRows = batches.map(batch => [
    runAtText,
    batch.category,
    batch.handling,
    batch.ids.join("、"),
    batch.count,
    batch.modalCheck,
    batch.postCheck,
    batch.note,
  ]);
  const detailRows = batches.flatMap(batch => batch.ids.map(appealId => [
    appealId,
    batch.category,
    batch.handling,
    runAtText,
    batch.modalCheck,
    batch.postCheck,
  ]));
  return { runAtText, summaryRows, detailRows, batches };
}

const APPEND_RECEIPT_WORKBOOK_PY = String.raw`
import json
import os
import sys
from copy import copy

from openpyxl import Workbook, load_workbook

payload = json.loads(sys.stdin.buffer.read().decode("utf-8"))
path = payload["workbookPath"]
summary_rows = payload.get("summaryRows", [])
detail_rows = payload.get("detailRows", [])
final_scan_text = payload.get("finalScanText", "")
summary_sheet_name = payload.get("summarySheetName", "Receipt")
detail_sheet_name = payload.get("detailSheetName", "Details")
summary_title = payload.get("summaryTitle", "Appeal Receipt")
summary_headers = payload.get("summaryHeaders", ["Time", "Category", "Action", "Appeal IDs", "Count", "Modal Check", "Post Check", "Note"])
detail_headers = payload.get("detailHeaders", ["Appeal ID", "Category", "Action", "Time", "Modal Check", "Post Check"])
summary_meta_labels = payload.get("summaryMetaLabels", ["Date", "Batch Count", "Appeal Count", "Final Scan"])

def copy_row_style(ws, src_row, dst_row, max_col):
    if src_row < 1 or src_row > ws.max_row:
        return
    for col in range(1, max_col + 1):
        src = ws.cell(src_row, col)
        dst = ws.cell(dst_row, col)
        if src.has_style:
            dst._style = copy(src._style)
        dst.number_format = src.number_format
        dst.alignment = copy(src.alignment)
        dst.border = copy(src.border)
        dst.fill = copy(src.fill)
        dst.font = copy(src.font)

def append_row(ws, values, max_col):
    row_index = ws.max_row + 1
    copy_row_style(ws, row_index - 1, row_index, max_col)
    for col, value in enumerate(values, 1):
        ws.cell(row_index, col).value = value
    return row_index

def create_workbook(path):
    wb = Workbook()
    ws = wb.active
    ws.title = summary_sheet_name
    ws.append([summary_title])
    ws.append([])
    ws.append([summary_meta_labels[0], ""])
    ws.append([summary_meta_labels[1], "=ROWS(A9:A9)"])
    ws.append([summary_meta_labels[2], "=SUM(E9:E9)"])
    ws.append([summary_meta_labels[3], ""])
    ws.append([])
    ws.append(summary_headers)
    detail = wb.create_sheet(detail_sheet_name)
    detail.append(detail_headers)
    directory = os.path.dirname(path)
    if directory:
        os.makedirs(directory, exist_ok=True)
    return wb

if os.path.exists(path):
    wb = load_workbook(path)
else:
    wb = create_workbook(path)

summary_ws = wb[summary_sheet_name] if summary_sheet_name in wb.sheetnames else wb.worksheets[0]
detail_ws = wb[detail_sheet_name] if detail_sheet_name in wb.sheetnames else (wb.worksheets[1] if len(wb.worksheets) > 1 else wb.create_sheet(detail_sheet_name))

if detail_ws.max_row < 1:
    detail_ws.append(detail_headers)

for row in summary_rows:
    append_row(summary_ws, row, 8)
for row in detail_rows:
    append_row(detail_ws, row, 6)

if summary_ws.max_row >= 9:
    summary_ws["B4"] = f"=ROWS(A9:A{summary_ws.max_row})"
    summary_ws["B5"] = f"=SUM(E9:E{summary_ws.max_row})"
if final_scan_text:
    summary_ws["B6"] = final_scan_text

wb.save(path)
print(json.dumps({
    "workbookPath": path,
    "summaryRows": len(summary_rows),
    "detailRows": len(detail_rows),
    "summaryMaxRow": summary_ws.max_row,
    "detailMaxRow": detail_ws.max_row,
}, ensure_ascii=False))
`;

function normalizePythonExecutableCandidates(pythonExecutable) {
  const defaultCandidates = [
    { command: CODEX_BUNDLED_PYTHON_EXECUTABLE, argsPrefix: [] },
    { command: "python", argsPrefix: [] },
    { command: "py", argsPrefix: ["-3"] },
  ];
  const rawCandidates = pythonExecutable === undefined || pythonExecutable === null || pythonExecutable === ""
    ? defaultCandidates
    : (Array.isArray(pythonExecutable) ? pythonExecutable : [pythonExecutable]);
  return rawCandidates.map(candidate => {
    if (typeof candidate === "string") return { command: candidate, argsPrefix: [] };
    return {
      command: candidate.command || candidate.path || candidate.executable,
      argsPrefix: Array.isArray(candidate.argsPrefix) ? candidate.argsPrefix : [],
    };
  }).filter(candidate => candidate.command);
}

async function runAppendReceiptWorkbookWithPython(candidate, payload, rows) {
  const { spawn } = await import("node:child_process");
  return await new Promise((resolve, reject) => {
    const child = spawn(candidate.command, [...candidate.argsPrefix, "-c", APPEND_RECEIPT_WORKBOOK_PY], {
      stdio: ["pipe", "pipe", "pipe"],
      windowsHide: true,
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", chunk => { stdout += chunk.toString(); });
    child.stderr.on("data", chunk => { stderr += chunk.toString(); });
    child.on("error", error => {
      reject(new Error(`${candidate.command}: ${String(error?.message || error)}`));
    });
    child.on("close", code => {
      if (code !== 0) {
        reject(new Error(`${candidate.command}: ${stderr || stdout || `exit ${code}`}`));
        return;
      }
      try {
        resolve({
          ...JSON.parse(stdout.trim()),
          pythonExecutable: candidate.command,
          pythonArgsPrefix: candidate.argsPrefix,
        });
      } catch {
        resolve({
          workbookPath: payload.workbookPath,
          stdout: stdout.trim(),
          summaryRows: rows.summaryRows.length,
          detailRows: rows.detailRows.length,
          pythonExecutable: candidate.command,
          pythonArgsPrefix: candidate.argsPrefix,
        });
      }
    });
    child.stdin.end(JSON.stringify(payload));
  });
}

export async function appendAppealReceiptWorkbook({
  workbookPath,
  receipts = [],
  runAt = new Date(),
  finalScanText = "",
  pythonExecutable,
  summarySheetName = "处理回执",
  detailSheetName = "ID明细",
  statusFilePath,
  writeStatus = true,
} = {}) {
  if (!workbookPath) throw new Error("workbookPath is required");
  const rows = buildAppealReceiptWorkbookRows({ receipts, runAt });
  const payload = {
    workbookPath,
    summaryRows: rows.summaryRows,
    detailRows: rows.detailRows,
    finalScanText,
    summarySheetName,
    detailSheetName,
    summaryTitle: "自动化申诉处理回执",
    summaryHeaders: ["处理时间", "类别", "处理方式", "申诉ID", "数量", "弹层ID核对", "提交后核对", "备注"],
    detailHeaders: ["申诉ID", "类别", "处理方式", "处理时间", "弹层ID核对", "提交后核对"],
    summaryMetaLabels: ["处理日期", "处理批次数", "处理申诉总数", "最终复扫结果"],
  };

  const failures = [];
  for (const candidate of normalizePythonExecutableCandidates(pythonExecutable)) {
    try {
      const result = await runAppendReceiptWorkbookWithPython(candidate, payload, rows);
      const excelWriteResult = {
        ok: true,
        workbookPath: result.workbookPath || workbookPath,
        summaryRows: result.summaryRows,
        detailRows: result.detailRows,
        pythonExecutable: result.pythonExecutable,
        fallbackFailures: failures,
      };
      if (writeStatus !== false) {
        await writeAppealRunStatus({
          currentStep: "Excel 回执写入完成",
          excelWriteResult,
          errorReason: "",
        }, { statusFilePath });
      }
      return { ...result, fallbackFailures: failures };
    } catch (error) {
      failures.push(String(error?.message || error));
    }
  }

  const error = new Error(`Failed to update appeal receipt workbook with all Python candidates: ${failures.join(" | ")}`);
  if (writeStatus !== false) {
    await writeAppealRunStatus({
      currentStep: "Excel 回执写入失败",
      excelWriteResult: { ok: false, workbookPath, fallbackFailures: failures },
      errorReason: error.message,
    }, { statusFilePath });
  }
  throw error;
}

const CATEGORY9_SAMPLE_LIBRARY_WORKBOOK_PATH = process.env.LEISU_APPEAL_SAMPLE_LIBRARY_WORKBOOK || join(
  process.env.LEISU_APPEAL_WORKSPACE || DEFAULT_LEISU_APPEAL_WORKSPACE,
  "outputs",
  "appeal-content-sample-library-v2",
  "违规内容样本库V2模板.xlsx",
);
const CATEGORY9_SAMPLE_LIBRARY_SHEET_NAME = "样本主表";
const CATEGORY9_SAMPLE_LIBRARY_MAINTENANCE_SHEET_NAME = "维护记录";
const CATEGORY9_SAMPLE_LIBRARY_VERSION = "V2";
const CATEGORY9_SAMPLE_LIBRARY_DEFAULT_STATUS = "待确认";
const CATEGORY9_SAMPLE_LIBRARY_COLUMN_ORDER = [
  "样本ID",
  "样本版本",
  "样本状态",
  "来源场景",
  "证据位置",
  "原始文本",
  "是否含图片",
  "单元格内图片",
  "图片文件名",
  "图片Hash",
  "OCR识别文本",
  "人工修正文本",
  "合并判定文本",
  "内容定性",
  "联系方式大类",
  "联系方式细类",
  "命中关键词/模式",
  "是否手机号直号",
  "是否暗语变体",
  "可自动定性",
  "强制人工复核原因",
  "白名单命中",
  "误判风险等级",
  "期望输出标签",
  "判断理由",
  "适用第九类分支",
  "备注",
  "录入人",
  "录入时间",
  "最新更新时间",
];
const CATEGORY9_SAMPLE_LIBRARY_DATE_COLUMNS = new Set(["录入时间", "最新更新时间"]);
const CATEGORY9_SAMPLE_LIBRARY_MAINTENANCE_COLUMNS = [
  "日期",
  "版本",
  "维护内容",
  "维护人",
  "是否同步Skill/规则",
  "备注",
];
const CATEGORY9_SAMPLE_LIBRARY_MAINTENANCE_DATE_COLUMNS = new Set(["日期"]);

function firstNonEmptyText(...values) {
  for (const value of values) {
    const text = String(value ?? "").trim();
    if (text) return text;
  }
  return "";
}

function joinUniqueTexts(values = [], separator = "；") {
  return [...new Set((values || []).map(value => String(value ?? "").trim()).filter(Boolean))].join(separator);
}

function category9SampleSourceScene(evidence = {}) {
  return String(evidence.sourceLabel || banSourceLabel(evidence.source) || "未知").trim() || "未知";
}

function category9SampleEvidenceLocation(evidence = {}) {
  const locations = [];
  const source = Number(evidence.source ?? evidence.mainRecord?.source ?? 0);
  if (String(evidence.banMessage || "").trim()) locations.push("申诉表违规发言记录");
  if (String(evidence.mainRecord?.message || "").trim() || String(evidence.mainRecord?.extra?.mod_content || "").trim()) {
    locations.push("封禁列表发言记录");
  }
  if (source === 2) locations.push("聊天室");
  if (source === 1) locations.push("社区帖子");
  if (source === 3) locations.push("社区评论");
  if (source === 4) locations.push("资讯");
  if ((evidence.nearbyContent?.rows || []).length) locations.push("附近内容");
  if ((evidence.imageEvidence || []).length) locations.push("图片");
  return joinUniqueTexts(locations) || "未知";
}

function category9SampleTextEvidence(evidence = {}) {
  return uniqueLimitedStrings(category9ViolationTexts(
    evidence,
    { mainRecord: evidence.mainRecord },
    evidence.nearbyContent || {}
  ), 40, 500);
}

function category9SampleContactMeta(assessment = {}, fallbackText = "") {
  const contactTypes = [...new Set((assessment.contactTypes || []).map(value => String(value || "").trim()).filter(Boolean))];
  const labelMap = {
    "direct-phone": { major: "手机号", detail: "11位手机号直号", pattern: "\\b1[3-9]\\d{9}\\b", darkVariant: false },
    "encoded-phone": { major: "手机号", detail: "中文大写/谐音手机号", pattern: "中文大写手机号暗语", darkVariant: true },
    "url": { major: "网址", detail: "网址/域名链接", pattern: "https?://|www\\.|域名", darkVariant: false },
    "qr-code": { major: "二维码", detail: "二维码/扫码", pattern: "二维码|扫码|QR码", darkVariant: false },
    "qq/group": { major: "QQ", detail: "QQ号/群号/纯数字QQ号", pattern: "QQ|扣扣|Q群|群号|^[1-9]\\d{4,9}$", darkVariant: false },
    "wechat/public-account": { major: "微信", detail: "微信/公众号/图标暗语", pattern: "微信|薇信|微|vx|v\\+|加微|绿泡泡|公众号|❤️|❤|♥|🌏", darkVariant: true },
    "ride-code": { major: "上车码", detail: "上车+字母数字", pattern: "上车+字母数字", darkVariant: true },
    "suspicious": { major: "其他", detail: "疑似联系方式", pattern: "疑似联系方式", darkVariant: false },
  };
  const orderedTypes = [...contactTypes];
  if (!orderedTypes.length && String(fallbackText || "").trim()) {
    if (/(微信|薇信|微|vx|v\+|加v|加微|绿泡泡|公众号|❤️|❤|♥|🌏)/i.test(fallbackText)) orderedTypes.push("wechat/public-account");
    else if (/(二维码|扫码|qr码|QR码)/i.test(fallbackText)) orderedTypes.push("qr-code");
    else if (/(qq|q群|扣扣|加扣|扣)/i.test(fallbackText)) orderedTypes.push("qq/group");
  }
  const details = [];
  const patterns = [];
  let major = "无";
  let darkVariant = false;
  for (const type of orderedTypes) {
    const meta = labelMap[type];
    if (!meta) continue;
    details.push(meta.detail);
    patterns.push(meta.pattern);
    if (meta.darkVariant) darkVariant = true;
    if (major === "无") major = meta.major;
    if (meta.major === "手机号") major = "手机号";
    if (meta.major === "微信" && major === "无") major = "微信";
    if (meta.major === "QQ" && major === "无") major = "QQ";
    if (meta.major === "二维码" && major === "无") major = "二维码";
    if (meta.major === "网址" && major === "无") major = "网址";
    if (meta.major === "上车码" && major === "无") major = "上车码";
  }
  if (!orderedTypes.length && assessment.classification === "明确联系方式") {
    major = "其他";
    details.push("明确联系方式");
  }
  if (assessment.classification === "明确联系方式" && assessment.directPhone) {
    major = "手机号";
    details.unshift("11位手机号直号");
    patterns.unshift("\\b1[3-9]\\d{9}\\b");
  }
  return {
    major,
    detail: joinUniqueTexts(details) || (assessment.classification === "未发布联系方式" ? "无" : "未细分"),
    pattern: joinUniqueTexts(patterns) || "未细分模式",
    darkVariant: darkVariant || (assessment.classification === "明确联系方式" && !assessment.directPhone && orderedTypes.length > 0),
  };
}

function category9SampleExpectedLabel(assessment = {}) {
  if (assessment.classification === "明确联系方式") {
    return assessment.directPhone ? "explicit_contact_manual_phone" : "explicit_contact";
  }
  if (assessment.classification === "疑似联系方式") return "suspected_contact";
  if (assessment.classification === "违规记录为空") return "empty_record";
  if (assessment.classification === "未发布联系方式") return "no_contact";
  return "unreadable";
}

function category9SampleRiskLevel(assessment = {}, judgment = {}) {
  if (assessment.directPhone || assessment.autoClassifiable === "人工复核" || judgment.needsManualReview) return "高";
  if (assessment.classification === "疑似联系方式" || assessment.classification === "违规记录为空") return "中";
  if (assessment.classification === "明确联系方式") return "低";
  return "中";
}

function category9SampleBranchLabel(evidence = {}, judgment = {}) {
  const source = Number(evidence.source ?? evidence.mainRecord?.source ?? 0);
  if (judgment.needsManualReview) {
    if (source === 2) return "聊天室";
    if (source === 1 || source === 3 || source === 4) return "社区/社区评论/资讯";
    return "通用人工复核";
  }
  if (source === 2) return "聊天室";
  if (source === 1 || source === 3 || source === 4) return "社区/社区评论/资讯";
  return "通用人工复核";
}

function category9SampleHash(record = {}) {
  const payload = {
    appealId: record.关联申诉ID || record.申诉ID || "",
    sourceScene: record.来源场景 || "",
    evidenceLocation: record.证据位置 || "",
    rawText: record.原始文本 || "",
    mergedText: record.合并判定文本 || "",
    contentClassification: record.内容定性 || "",
    contactMajor: record.联系方式大类 || "",
    contactDetail: record.联系方式细类 || "",
    matchedPattern: record["命中关键词/模式"] || "",
    directPhone: record.是否手机号直号 || "",
    darkVariant: record.是否暗语变体 || "",
    autoClassifiable: record.可自动定性 || "",
    whitelistHit: record.白名单命中 || "",
    imageFileName: record.图片文件名 || "",
    ocrText: record.OCR识别文本 || "",
    actionKey: record.期望输出标签 || "",
  };
  return createHash("sha256").update(JSON.stringify(payload)).digest("hex").slice(0, 24);
}

export function buildCategory9SampleBackfillRecord({
  evidence = {},
  judgment = {},
  sampleId = "",
  sampleVersion = CATEGORY9_SAMPLE_LIBRARY_VERSION,
  sampleStatus = CATEGORY9_SAMPLE_LIBRARY_DEFAULT_STATUS,
  runAt = new Date(),
  recorder = "Codex",
  ocrText = "",
  imageFileName = "",
  imageHash = "",
  whiteListHit,
  embedImage = false,
  remarks = "",
} = {}) {
  const assessment = evidence.contentAssessment || {};
  const sourceScene = category9SampleSourceScene(evidence);
  const sampleTexts = category9SampleTextEvidence(evidence);
  const rawText = firstNonEmptyText(
    evidence.banMessage,
    evidence.mainRecord?.message,
    evidence.mainRecord?.extra?.mod_content,
    sampleTexts[0]
  );
  const mergedText = joinUniqueTexts([
    rawText,
    ...(ocrText ? [ocrText] : []),
    ...sampleTexts,
  ], "\n");
  const images = evidence.imageEvidence || [];
  const hasImage = images.length > 0;
  const imageNames = joinUniqueTexts([
    imageFileName,
    ...images.map(image => image.name || image.url || image.source || "").filter(Boolean),
  ]);
  const contactMeta = category9SampleContactMeta(assessment, mergedText || rawText);
  const autoClassifiable = String(assessment.autoClassifiable || (assessment.classification === "疑似联系方式" ? "人工复核" : assessment.classification === "明确联系方式" ? "是" : assessment.classification === "违规记录为空" ? "人工复核" : "否"));
  const directPhone = assessment.directPhone ? "是" : "否";
  const darkVariant = contactMeta.darkVariant ? "是" : "否";
  const whitelist = whiteListHit === undefined || whiteListHit === null ? false : !!whiteListHit;
  const manualReason = autoClassifiable === "人工复核"
    ? firstNonEmptyText(assessment.reason, judgment.reason, evidence.forcedManualReviewReason)
    : "";
  const contentClassification = firstNonEmptyText(assessment.classification, judgment.needsManualReview ? "疑似联系方式" : "");
  const expectedLabel = category9SampleExpectedLabel(assessment);
  const riskLevel = category9SampleRiskLevel(assessment, judgment);
  const branchLabel = category9SampleBranchLabel(evidence, judgment);
  const reasonText = firstNonEmptyText(judgment.reason, assessment.reason, evidence.forcedManualReviewReason);
  const record = {
    "样本ID": sampleId || evidence.appealId || judgment.appealId || "",
    "样本版本": sampleVersion,
    "样本状态": sampleStatus,
    "来源场景": sourceScene,
    "证据位置": category9SampleEvidenceLocation(evidence),
    "原始文本": rawText,
    "是否含图片": hasImage ? "是" : "否",
    "单元格内图片": embedImage && hasImage ? "是" : "否",
    "图片文件名": imageNames,
    "图片Hash": imageHash || category9SampleHash({
      关联申诉ID: sampleId || evidence.appealId || judgment.appealId || "",
      来源场景: sourceScene,
      证据位置: category9SampleEvidenceLocation(evidence),
      原始文本: rawText,
      合并判定文本: mergedText,
      内容定性: contentClassification,
      联系方式大类: contactMeta.major,
      联系方式细类: contactMeta.detail,
      "命中关键词/模式": contactMeta.pattern,
      是否手机号直号: directPhone,
      是否暗语变体: darkVariant,
      可自动定性: autoClassifiable,
      白名单命中: whitelist ? "是" : "否",
      图片文件名: imageNames,
      OCR识别文本: ocrText || "",
      期望输出标签: expectedLabel,
    }),
    "OCR识别文本": ocrText || "",
    "人工修正文本": "",
    "合并判定文本": mergedText,
    "内容定性": contentClassification,
    "联系方式大类": contactMeta.major,
    "联系方式细类": contactMeta.detail,
    "命中关键词/模式": contactMeta.pattern,
    "是否手机号直号": directPhone,
    "是否暗语变体": darkVariant,
    "可自动定性": autoClassifiable,
    "强制人工复核原因": manualReason,
    "白名单命中": whitelist ? "是" : "否",
    "误判风险等级": riskLevel,
    "期望输出标签": expectedLabel,
    "判断理由": reasonText,
    "适用第九类分支": branchLabel,
    "备注": firstNonEmptyText(
      remarks,
      `申诉ID=${sampleId || evidence.appealId || judgment.appealId || ""}；处理=${judgment.actionKey || judgment.decision || ""}；来源=${sourceScene}`
    ),
    "录入人": recorder,
    "录入时间": toDateString(runAt),
    "最新更新时间": toDateString(runAt),
  };
  return record;
}

function toDateString(value = new Date()) {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
}

function normalizeCategory9SampleRow(record = {}) {
  return CATEGORY9_SAMPLE_LIBRARY_COLUMN_ORDER.reduce((row, header) => {
    row[header] = record[header] ?? "";
    return row;
  }, {});
}

function normalizeCategory9MaintenanceRow(entry = {}) {
  return CATEGORY9_SAMPLE_LIBRARY_MAINTENANCE_COLUMNS.reduce((row, header) => {
    row[header] = entry[header] ?? "";
    return row;
  }, {});
}

function getCategory9EvidenceByAppealId(evidenceSource, appealId) {
  const id = String(appealId || "").trim();
  if (!id || !evidenceSource) return null;
  if (typeof evidenceSource.get === "function") {
    return evidenceSource.get(id)
      ?? evidenceSource.get(Number(id))
      ?? evidenceSource.get(appealId)
      ?? null;
  }
  if (Array.isArray(evidenceSource)) {
    return evidenceSource.find(item => String(item?.appealId || item?.id || "").trim() === id) || null;
  }
  return evidenceSource[id] ?? evidenceSource[Number(id)] ?? evidenceSource[appealId] ?? null;
}

export function buildCategory9SampleBackfillRecordFromJudgment({
  judgment = {},
  evidenceSource = null,
  sampleId,
  sampleVersion = CATEGORY9_SAMPLE_LIBRARY_VERSION,
  sampleStatus = CATEGORY9_SAMPLE_LIBRARY_DEFAULT_STATUS,
  runAt = new Date(),
  recorder = "Codex",
  ocrText = "",
  imageFileName = "",
  imageHash = "",
  whiteListHit,
  embedImage = false,
  remarks = "",
} = {}) {
  const appealId = String(judgment.appealId || judgment.id || "").trim();
  const evidence = getCategory9EvidenceByAppealId(evidenceSource, appealId)
    || (judgment.evidence && typeof judgment.evidence === "object" && !Array.isArray(judgment.evidence) ? judgment.evidence : null)
    || judgment.evidenceBundle
    || judgment.sourceEvidence
    || judgment;
  return buildCategory9SampleBackfillRecord({
    evidence,
    judgment,
    sampleId: sampleId || appealId,
    sampleVersion,
    sampleStatus,
    runAt,
    recorder,
    ocrText,
    imageFileName,
    imageHash,
    whiteListHit,
    embedImage,
    remarks,
  });
}

const APPEND_CATEGORY9_SAMPLE_LIBRARY_POWERSHELL = String.raw`
$ErrorActionPreference = 'Stop'
$utf8 = [System.Text.Encoding]::UTF8
[Console]::InputEncoding = $utf8
[Console]::OutputEncoding = $utf8
$reader = New-Object System.IO.StreamReader([Console]::OpenStandardInput(), $utf8, $true)
$payload = $reader.ReadToEnd() | ConvertFrom-Json
$reader.Dispose()
$excel = New-Object -ComObject Excel.Application
$excel.Visible = $false
$excel.DisplayAlerts = $false
$excel.EnableEvents = $false
$excel.ScreenUpdating = $false
$result = [ordered]@{
  workbookPath = $payload.workbookPath
  sampleRows = 0
  sampleIds = @()
  maintenanceRows = 0
}
function Set-CellValue($cell, $value, $isDateColumn) {
  if ($null -eq $value) { return }
  if ($isDateColumn) {
    if ($value -is [datetime]) {
      $cell.Value2 = $value
      return
    }
    $text = [string]$value
    if ([string]::IsNullOrWhiteSpace($text)) { return }
    try {
      $cell.Value2 = [datetime]::Parse($text)
    } catch {
      $cell.Value2 = $text
    }
    return
  }
  try {
    $cell.Value2 = $value
  } catch {
    $cell.Value2 = [string]$value
  }
}
function EnsureListObject($workbook, $sheetName, $headers, $tableName) {
  $sheet = $null
  try {
    $sheet = $workbook.Worksheets.Item($sheetName)
  } catch {
    $sheet = $null
  }
  if ($null -eq $sheet) {
    $sheet = $workbook.Worksheets.Add()
    $sheet.Name = $sheetName
  }
  if ($sheet.ListObjects.Count -eq 0) {
    for ($i = 0; $i -lt $headers.Count; $i++) {
      $sheet.Cells.Item(1, $i + 1).Value2 = [string]$headers[$i]
    }
    $headerRange = $sheet.Range($sheet.Cells.Item(1, 1), $sheet.Cells.Item(1, $headers.Count))
    $listObject = $sheet.ListObjects.Add(1, $headerRange, $null, 1)
    try { $listObject.Name = $tableName } catch {}
    return $listObject
  }
  return $sheet.ListObjects.Item(1)
}
try {
  $wb = $excel.Workbooks.Open($payload.workbookPath)
  try {
    $headers = @($payload.headers)
    $table = EnsureListObject $wb $payload.sheetName $headers 'Category9SampleTable'
    $maxSampleNumber = 0
    if ($table.DataBodyRange -ne $null) {
      $firstCol = $table.DataBodyRange.Columns.Item(1).Value2
      if ($firstCol -is [System.Array]) {
        foreach ($value in $firstCol) {
          $text = [string]$value
          if ($text -match '^V(\d+)$') {
            $num = [int]$Matches[1]
            if ($num -gt $maxSampleNumber) { $maxSampleNumber = $num }
          }
        }
      } elseif ($null -ne $firstCol) {
        $text = [string]$firstCol
        if ($text -match '^V(\d+)$') {
          $maxSampleNumber = [int]$Matches[1]
        }
      }
    }

    foreach ($row in @($payload.rows)) {
      $sampleIdProperty = $row.PSObject.Properties['样本ID']
      $sampleId = if ($sampleIdProperty) { [string]$sampleIdProperty.Value } else { "" }
      if ([string]::IsNullOrWhiteSpace($sampleId)) {
        $maxSampleNumber += 1
        $sampleId = ('V{0:00000}' -f $maxSampleNumber)
      } elseif ($sampleId -match '^V(\d+)$') {
        $num = [int]$Matches[1]
        if ($num -gt $maxSampleNumber) { $maxSampleNumber = $num }
      }
      if ($sampleIdProperty) { $row.'样本ID' = $sampleId } else { $row | Add-Member -NotePropertyName '样本ID' -NotePropertyValue $sampleId -Force }

      $listRow = $table.ListRows.Add()
      $range = $listRow.Range
      for ($i = 0; $i -lt $headers.Count; $i++) {
        $header = [string]$headers[$i]
        $property = $row.PSObject.Properties[$header]
        if ($null -eq $property) { continue }
        $value = $property.Value
        $cell = $range.Cells.Item(1, $i + 1)
        Set-CellValue $cell $value ($payload.dateColumns -contains $header)
      }

      $result.sampleRows += 1
      $result.sampleIds += $sampleId
    }

    if ($payload.maintenanceEntry -and $payload.maintenanceEntry.enabled) {
      $mHeaders = @($payload.maintenanceHeaders)
      $mTable = EnsureListObject $wb $payload.maintenanceSheetName $mHeaders 'Category9SampleMaintenance'
      $mRow = $mTable.ListRows.Add()
      $mRange = $mRow.Range
      for ($i = 0; $i -lt $mHeaders.Count; $i++) {
        $header = [string]$mHeaders[$i]
        $property = $payload.maintenanceEntry.PSObject.Properties[$header]
        if ($null -eq $property) { continue }
        $value = $property.Value
        $cell = $mRange.Cells.Item(1, $i + 1)
        Set-CellValue $cell $value ($payload.maintenanceDateColumns -contains $header)
      }
      $result.maintenanceRows = 1
    }

    $wb.Save()
  } finally {
    $wb.Close($true) | Out-Null
  }
  Write-Output ($result | ConvertTo-Json -Depth 10 -Compress)
} finally {
  $excel.Quit() | Out-Null
  [void][System.Runtime.InteropServices.Marshal]::ReleaseComObject($excel)
}
`;

async function runAppendCategory9SampleWorkbookWithPowerShell(payload) {
  const { spawn } = await import("node:child_process");
  return await new Promise((resolve, reject) => {
    const child = spawn("powershell.exe", ["-NoLogo", "-NoProfile", "-STA", "-Command", APPEND_CATEGORY9_SAMPLE_LIBRARY_POWERSHELL], {
      stdio: ["pipe", "pipe", "pipe"],
      windowsHide: true,
    });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", chunk => { stdout += chunk.toString(); });
    child.stderr.on("data", chunk => { stderr += chunk.toString(); });
    child.on("error", error => {
      reject(new Error(`powershell.exe: ${String(error?.message || error)}`));
    });
    child.on("close", code => {
      if (code !== 0) {
        reject(new Error(`powershell.exe: ${stderr || stdout || `exit ${code}`}`));
        return;
      }
      try {
        resolve(JSON.parse(stdout.trim()));
      } catch {
        resolve({
          workbookPath: payload.workbookPath,
          stdout: stdout.trim(),
          sampleRows: payload.rows?.length || 0,
          sampleIds: [],
          maintenanceRows: payload.maintenanceEntry?.enabled ? 1 : 0,
        });
      }
    });
    child.stdin.end(JSON.stringify(payload));
  });
}

export async function appendCategory9SampleLibraryWorkbook({
  workbookPath = CATEGORY9_SAMPLE_LIBRARY_WORKBOOK_PATH,
  records = [],
  runAt = new Date(),
  maintenanceEntry = null,
  statusFilePath,
  writeStatus = true,
} = {}) {
  if (!workbookPath) throw new Error("workbookPath is required");
  const rows = (records || []).map(record => normalizeCategory9SampleRow({
    ...record,
    "录入时间": record?.["录入时间"] || toDateString(runAt),
    "最新更新时间": record?.["最新更新时间"] || toDateString(runAt),
    "样本版本": record?.["样本版本"] || CATEGORY9_SAMPLE_LIBRARY_VERSION,
    "样本状态": record?.["样本状态"] || CATEGORY9_SAMPLE_LIBRARY_DEFAULT_STATUS,
    "录入人": record?.["录入人"] || "Codex",
  }));
  if (!rows.length && !maintenanceEntry) {
    return {
      ok: true,
      workbookPath,
      sampleRows: 0,
      sampleIds: [],
      maintenanceRows: 0,
      skipped: true,
    };
  }

  const payload = {
    workbookPath,
    sheetName: CATEGORY9_SAMPLE_LIBRARY_SHEET_NAME,
    headers: CATEGORY9_SAMPLE_LIBRARY_COLUMN_ORDER,
    rows,
    dateColumns: [...CATEGORY9_SAMPLE_LIBRARY_DATE_COLUMNS],
    maintenanceSheetName: CATEGORY9_SAMPLE_LIBRARY_MAINTENANCE_SHEET_NAME,
    maintenanceHeaders: CATEGORY9_SAMPLE_LIBRARY_MAINTENANCE_COLUMNS,
    maintenanceDateColumns: [...CATEGORY9_SAMPLE_LIBRARY_MAINTENANCE_DATE_COLUMNS],
    maintenanceEntry: maintenanceEntry
      ? {
        enabled: true,
        ...normalizeCategory9MaintenanceRow({
          ...maintenanceEntry,
          日期: maintenanceEntry.日期 || toDateString(runAt),
        }),
      }
      : { enabled: false },
  };

  const result = await runAppendCategory9SampleWorkbookWithPowerShell(payload);
  const sampleBackfillResult = {
    ok: true,
    workbookPath: result.workbookPath || workbookPath,
    sampleRows: result.sampleRows ?? rows.length,
    sampleIds: result.sampleIds || [],
    maintenanceRows: result.maintenanceRows || 0,
  };

  if (writeStatus !== false) {
    await writeAppealRunStatus({
      currentStep: "第九类样本回填完成",
      sampleBackfillResult,
      errorReason: "",
    }, { statusFilePath });
  }

  return { ...result, sampleBackfillResult };
}

export async function submitCategory9BatchViaApiWithSampleBackfill({
  tab,
  page,
  appealIds,
  action,
  name,
  sampleBackfillRecords = [],
  sampleWorkbookPath = CATEGORY9_SAMPLE_LIBRARY_WORKBOOK_PATH,
  sampleMaintenanceEntry = null,
  sampleWriteStatus = true,
  options = {},
} = {}) {
  const receipt = await submitAppealBatchViaApi({ tab, page, appealIds, action, name, options });
  const records = Array.isArray(sampleBackfillRecords) ? sampleBackfillRecords.filter(Boolean) : [];
  if (!records.length && !sampleMaintenanceEntry) {
    return { ...receipt, sampleBackfillResult: null };
  }

  const runAt = options.now || new Date();
  const maintenanceEntry = sampleMaintenanceEntry || {
    日期: runAt,
    版本: CATEGORY9_SAMPLE_LIBRARY_VERSION,
    维护内容: `第九类提交后回填：${receipt.ids.join("、") || "无"}`,
    维护人: "Codex",
    "是否同步Skill/规则": "是",
    备注: receipt.action || "",
  };

  const sampleBackfillResult = await appendCategory9SampleLibraryWorkbook({
    workbookPath: sampleWorkbookPath,
    records,
    runAt,
    maintenanceEntry,
    statusFilePath: options.statusFilePath,
    writeStatus: sampleWriteStatus,
  });

  return { ...receipt, sampleBackfillResult };
}

export async function submitCategory9JudgmentsViaApiWithSampleBackfill({
  tab,
  page,
  judgments = [],
  evidenceSource = null,
  sampleWorkbookPath = CATEGORY9_SAMPLE_LIBRARY_WORKBOOK_PATH,
  sampleMaintenanceEntry = null,
  sampleWriteStatus = true,
  options = {},
} = {}) {
  const grouped = groupCategory9JudgmentsForSubmit(judgments);
  const receipts = [];
  const manualReview = grouped.manualReview || { ids: [], judgments: [] };
  const runAt = options.now || new Date();

  for (const [actionKey, group] of Object.entries(grouped)) {
    if (actionKey === "manualReview" || !group?.ids?.length) continue;
    const sampleBackfillRecords = (group.judgments || []).map(judgment => buildCategory9SampleBackfillRecordFromJudgment({
      judgment,
      evidenceSource,
      sampleId: judgment.sampleId || judgment.appealId || "",
      sampleVersion: options.sampleVersion ?? CATEGORY9_SAMPLE_LIBRARY_VERSION,
      sampleStatus: options.sampleStatus ?? CATEGORY9_SAMPLE_LIBRARY_DEFAULT_STATUS,
      runAt,
      recorder: options.recorder || "Codex",
      ocrText: judgment.ocrText || "",
      imageFileName: judgment.imageFileName || "",
      imageHash: judgment.imageHash || "",
      whiteListHit: judgment.whiteListHit,
      embedImage: judgment.embedImage ?? false,
      remarks: judgment.remarks || "",
    }));
    const receipt = await submitCategory9BatchViaApiWithSampleBackfill({
      tab,
      page,
      appealIds: group.ids,
      action: group.action,
      name: actionKey,
      sampleBackfillRecords,
      sampleWorkbookPath,
      sampleMaintenanceEntry,
      sampleWriteStatus,
      options: {
        ...options,
        now: runAt,
      },
    });
    receipts.push(receipt);
  }

  let manualReviewSampleBackfillResult = null;
  if (manualReview.judgments?.length) {
    const sampleBackfillRecords = (manualReview.judgments || []).map(judgment => buildCategory9SampleBackfillRecordFromJudgment({
      judgment,
      evidenceSource,
      sampleId: judgment.sampleId || judgment.appealId || "",
      sampleVersion: options.sampleVersion ?? CATEGORY9_SAMPLE_LIBRARY_VERSION,
      sampleStatus: options.sampleStatus ?? CATEGORY9_SAMPLE_LIBRARY_DEFAULT_STATUS,
      runAt,
      recorder: options.recorder || "Codex",
      ocrText: judgment.ocrText || "",
      imageFileName: judgment.imageFileName || "",
      imageHash: judgment.imageHash || "",
      whiteListHit: judgment.whiteListHit,
      embedImage: judgment.embedImage ?? false,
      remarks: judgment.remarks || "",
    }));
    manualReviewSampleBackfillResult = await appendCategory9SampleLibraryWorkbook({
      workbookPath: sampleWorkbookPath,
      records: sampleBackfillRecords,
      runAt,
      maintenanceEntry: {
        日期: runAt,
        版本: CATEGORY9_SAMPLE_LIBRARY_VERSION,
        维护内容: `第九类人工复核样本回写：${manualReview.ids.join("、") || "无"}`,
        维护人: "Codex",
        "是否同步Skill/规则": "是",
        备注: "人工复核/未提交样本与已提交样本写入同一本V2模板；默认样本状态为待确认。",
      },
      statusFilePath: options.statusFilePath,
      writeStatus: sampleWriteStatus,
    });
  }

  return {
    category: "category9",
    manualReview: {
      ids: [...manualReview.ids],
      judgments: [...manualReview.judgments],
    },
    receipts,
    manualReviewSampleBackfillResult,
  };
}
