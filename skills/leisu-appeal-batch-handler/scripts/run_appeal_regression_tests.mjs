import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import * as helper from "./appeal_workflow_helpers.mjs";

const casesUrl = new URL("../tests/appeal_regression_cases.json", import.meta.url);

function actionGroupContains(classification, actionGroup, appealId) {
  return (classification.actionGroups?.[actionGroup] || []).some(row => String(row.appealId) === String(appealId));
}

function candidateContains(candidates, key, appealId) {
  return (candidates?.[key] || []).some(row => String(row.appealId) === String(appealId));
}

function runTableCases(cases) {
  const results = [];
  for (const testCase of cases) {
    const classification = helper.classifyRowsForAutoSubmit([testCase.row]);
    const passed = actionGroupContains(classification, testCase.expectedActionGroup, testCase.row.appealId);
    assert.equal(
      passed,
      true,
      `${testCase.id} expected action group ${testCase.expectedActionGroup}, got ${JSON.stringify(classification.actionGroups)}`,
    );
    results.push({ id: testCase.id, passed: true, expected: testCase.expectedActionGroup });
  }
  return results;
}

function runCandidateCases(cases) {
  const results = [];
  for (const testCase of cases) {
    if (testCase.expectedTrackCandidate) {
      const candidates = helper.classifyTrackEvidenceCandidates([testCase.row]);
      const passed = candidateContains(candidates, testCase.expectedTrackCandidate, testCase.row.appealId);
      assert.equal(
        passed,
        true,
        `${testCase.id} expected track candidate ${testCase.expectedTrackCandidate}, got ${JSON.stringify(candidates)}`,
      );
      results.push({ id: testCase.id, passed: true, expected: testCase.expectedTrackCandidate });
    }
    if (testCase.expectedCategory9Candidate !== undefined) {
      const candidates = helper.classifyCategory9Candidates([testCase.row]);
      const found = candidateContains(candidates, "category9", testCase.row.appealId);
      assert.equal(
        found,
        testCase.expectedCategory9Candidate,
        `${testCase.id} expected category9=${testCase.expectedCategory9Candidate}, got ${JSON.stringify(candidates)}`,
      );
      results.push({ id: testCase.id, passed: true, expected: `category9=${testCase.expectedCategory9Candidate}` });
    }
  }
  return results;
}

function runTrackCases(cases) {
  const results = [];
  for (const testCase of cases) {
    const judgment = helper.judgeTrackEvidence(testCase.evidence);
    assert.equal(judgment.decision, testCase.expectedDecision, `${testCase.id} decision mismatch`);
    assert.equal(judgment.actionKey ?? null, testCase.expectedActionKey ?? null, `${testCase.id} actionKey mismatch`);
    results.push({ id: testCase.id, passed: true, expected: testCase.expectedActionKey, actual: judgment.actionKey });
  }
  return results;
}

function runCategory9Cases(cases) {
  const results = [];
  for (const testCase of cases) {
    const judgment = helper.judgeCategory9Evidence(testCase.evidence);
    assert.equal(judgment.actionKey ?? null, testCase.expectedActionKey ?? null, `${testCase.id} actionKey mismatch: ${judgment.reason}`);
    if (testCase.expectedDecision) {
      assert.equal(judgment.decision, testCase.expectedDecision, `${testCase.id} decision mismatch`);
    }
    results.push({ id: testCase.id, passed: true, expected: testCase.expectedActionKey, actual: judgment.actionKey, decision: judgment.decision });
  }
  return results;
}

function runContentCases(cases) {
  const results = [];
  for (const testCase of cases) {
    const classification = helper.classifyCategory9ContactContent([testCase.text], { recordText: testCase.text });
    assert.equal(classification.classification, testCase.expectedClassification, `${testCase.id} classification mismatch`);
    assert.equal(classification.autoClassifiable, testCase.expectedAutoClassifiable, `${testCase.id} autoClassifiable mismatch`);
    assert.equal(classification.directPhone, testCase.expectedDirectPhone, `${testCase.id} directPhone mismatch`);
    results.push({ id: testCase.id, passed: true, expected: testCase.expectedClassification });
  }
  return results;
}

const startedAt = Date.now();
const [rulebook, cases] = await Promise.all([
  helper.loadAppealRulebook(),
  readFile(casesUrl, "utf8").then(JSON.parse),
]);

const rulebookValidation = helper.validateAppealRulebook(rulebook);
assert.equal(rulebookValidation.ok, true, `rulebook validation failed: ${rulebookValidation.errors.join("; ")}`);

const actionDiff = helper.diffRulebookActionsAgainstHelper(rulebook);
assert.equal(actionDiff.ok, true, `rulebook/helper action drift: ${JSON.stringify(actionDiff)}`);

const output = {
  ok: true,
  ruleVersion: rulebook.ruleVersion,
  caseVersion: cases.updatedAt,
  elapsedMs: Date.now() - startedAt,
  counts: {
    tableCases: cases.tableCases.length,
    candidateCases: cases.candidateCases.length,
    trackCases: cases.trackCases.length,
    category9Cases: cases.category9Cases.length,
    contentCases: cases.contentCases.length,
  },
  results: {
    table: runTableCases(cases.tableCases || []),
    candidates: runCandidateCases(cases.candidateCases || []),
    track: runTrackCases(cases.trackCases || []),
    category9: runCategory9Cases(cases.category9Cases || []),
    content: runContentCases(cases.contentCases || []),
  },
  warnings: rulebookValidation.warnings,
};

console.log(JSON.stringify(output, null, 2));
