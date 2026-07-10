const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert");

const ROOT = process.cwd();
const OUT = path.join(ROOT, "audits", "source-audit-result.json");
const app = fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");
const css = fs.readFileSync(path.join(ROOT, "styles.css"), "utf8");
const readme = fs.readFileSync(path.join(ROOT, "README.md"), "utf8");
const caseData = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "cases", "case-001.json"), "utf8"));
const learnerSource = [app, html, css].join("\n");

const checks = [];
function check(name, fn) {
  try {
    fn();
    checks.push({ name, status: "PASS" });
  } catch (error) {
    checks.push({ name, status: "FAIL", detail: error.message });
  }
}

check("Canonical Case 001 path is used", () => {
  assert(app.includes('const CASE_PATH = "data/cases/case-001.json";'));
  assert(!app.includes("case-001.prototype.json"));
});

check("Case content is not hard-coded into app", () => {
  assert(!app.includes(caseData.internal_title), "internal title appears in app.js");
  assert(!app.includes(caseData.station.patient_opening.line), "patient opening appears in app.js");
});

check("Required station gates and labels exist", () => {
  [
    "Start station",
    "I have explained my plan to the patient",
    "Finish this attempt?",
    "After this, the station will lock and Review will open.",
    "Finish and open Review",
    "Return to station",
    "David says:",
    "Examiner gives:"
  ].forEach((text) => assert(app.includes(text), `missing ${text}`));
});

check("Addendum practice modes are represented", () => {
  ["Learn the road", "Practise with Hints", "Run blind", "Recall your attempt"].forEach((text) => {
    assert(app.includes(text), `missing ${text}`);
  });
  assert(app.includes("HOLD"), "held modes not marked");
});

check("Missing mastery fields remain absent and documented as HOLD", () => {
  [
    "reading_time_plan",
    "gold_run",
    "logic_track",
    "road_map",
    "flexibility_checkpoints",
    "hints",
    "recovery_pathways",
    "practice_segments",
    "review_recall_prompts",
    "practice_modes"
  ].forEach((field) => assert(!(field in caseData), `${field} unexpectedly present`));
  assert(readme.includes("Learn the road") && readme.includes("remain HOLD"));
});

check("Forbidden learner-facing words are absent from UI source", () => {
  const forbidden = [
    /\bAMC\b/i,
    /\bADHD\b/i,
    /voice recognition/i,
    /voice scoring/i,
    /required typing/i,
    /\bbadges?\b/i,
    /\bXP\b/,
    /\bstreaks?\b/i,
    /\bconfetti\b/i,
    /\breward/i,
    /\bgamification\b/i,
    /\baccounts?\b/i,
    /\blogin\b/i,
    /\banalytics\b/i,
    /\bMastered\b/i,
    /\bCore\b/,
    /\bReserve\b/,
    /\bExpansion\b/,
    /release-ready/i,
    /governance/i,
    /clinical_status/i,
    /canonical lock/i
  ];
  const hits = forbidden.filter((pattern) => pattern.test(learnerSource)).map(String);
  assert.deepStrictEqual(hits, []);
});

check("Authority addendum and gap reports exist", () => {
  assert(fs.existsSync(path.join(ROOT, "authority-packs", "clinical-pathway-codex-authority-pack-v2", "CANDIDATE_PURPOSE_ALIGNMENT_ADDENDUM.md")));
  assert(fs.existsSync(path.join(ROOT, "docs", "CASE_001_MASTERY_CONTENT_GAP_REPORT.md")));
  assert(fs.existsSync(path.join(ROOT, "docs", "PRE_BUILD_READINESS_REPORT.md")));
});

const output = {
  generated_at: new Date().toISOString(),
  passed: checks.every((item) => item.status === "PASS"),
  checks
};
fs.writeFileSync(OUT, `${JSON.stringify(output, null, 2)}\n`);
console.log(JSON.stringify(output, null, 2));
process.exit(output.passed ? 0 : 1);
