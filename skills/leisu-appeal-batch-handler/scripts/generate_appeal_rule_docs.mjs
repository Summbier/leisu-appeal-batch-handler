import { readFile, writeFile } from "node:fs/promises";
import * as helper from "./appeal_workflow_helpers.mjs";

const outputUrl = new URL("../references/appeal_rules.generated.md", import.meta.url);
const checkOnly = process.argv.includes("--check");

function actionText(action = {}) {
  return [
    action.result,
    action.interval,
    action.reason ? `解封原因：${action.reason}` : "",
    action.reply ? `回复：${action.reply}` : "",
    action.manualReply ? `手动回复：${action.manualReply}` : "",
  ].filter(Boolean).join(" + ");
}

function renderRulebook(rulebook) {
  const lines = [
    "# Appeal Rules Generated Summary",
    "",
    `Generated from \`references/appeal_rules.json\`. Rule version: \`${rulebook.ruleVersion}\`.`,
    "",
    "Do not edit this generated summary by hand. Update the JSON rulebook first, then rerun `node scripts/generate_appeal_rule_docs.mjs`.",
    "",
    "## Global Policies",
    "",
    `- Trusted candidate scope: \`${rulebook.globalPolicies?.trustedCandidateScope || ""}\``,
    `- Preferred submit mode: \`${rulebook.globalPolicies?.submissionPolicy?.preferredSubmitMode || ""}\``,
    `- Submit endpoint: \`${rulebook.globalPolicies?.submissionPolicy?.apiEndpoint || ""}\``,
    `- Subagents readonly only: \`${rulebook.globalPolicies?.subagentPolicy?.readonlyOnly === true}\``,
    "",
    "## Action Dictionary",
    "",
    "| Action Key | Handling |",
    "|---|---|",
  ];

  for (const [key, action] of Object.entries(rulebook.actions || {})) {
    lines.push(`| \`${key}\` | ${actionText(action)} |`);
  }

  lines.push("", "## Categories", "", "| Category | Evidence Scope | Default / Decision Actions |", "|---|---|---|");
  for (const category of rulebook.categories || []) {
    const actions = [
      category.defaultActionKey ? `default: \`${category.defaultActionKey}\`` : "",
      ...(category.decisions || []).map(decision => `${decision.name}: ${decision.actionKey ? `\`${decision.actionKey}\`` : "manual-review"}`),
    ].filter(Boolean).join("<br>");
    lines.push(`| ${category.name} | \`${category.evidenceScope}\` | ${actions || "see detailed scenarios"} |`);
  }

  lines.push("", "## Category 9 Scenarios", "");
  for (const [sourceName, source] of Object.entries(rulebook.category9?.sources || {})) {
    lines.push(`### ${sourceName}`, "");
    for (const scenario of source.scenarios || []) {
      const target = scenario.actionKey ? `\`${scenario.actionKey}\`` : "manual-review";
      lines.push(`- ${scenario.when} => ${target}`);
    }
    lines.push("");
  }

  lines.push("## Maintenance Checklist", "");
  for (const item of rulebook.maintenance?.onCategoryAddedOrChanged || []) {
    lines.push(`- ${item}`);
  }
  lines.push("");

  return `${lines.join("\n").replace(/[ \t]+\n/g, "\n")}\n`;
}

const rulebook = await helper.loadAppealRulebook();
const validation = helper.validateAppealRulebook(rulebook);
if (!validation.ok) {
  throw new Error(`Invalid rulebook: ${validation.errors.join("; ")}`);
}

const markdown = renderRulebook(rulebook);
if (checkOnly) {
  const existing = await readFile(outputUrl, "utf8").catch(() => "");
  if (existing !== markdown) {
    throw new Error("Generated rule summary is stale. Run node scripts/generate_appeal_rule_docs.mjs.");
  }
  console.log(JSON.stringify({ ok: true, checked: true, output: outputUrl.pathname, ruleVersion: rulebook.ruleVersion }, null, 2));
} else {
  await writeFile(outputUrl, markdown, "utf8");
  console.log(JSON.stringify({ ok: true, generated: outputUrl.pathname, ruleVersion: rulebook.ruleVersion }, null, 2));
}
