const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const ROOT = "http://127.0.0.1:4173/";
const STORAGE_KEY = "clinical-pathway-v2-case-001";
const OUT_DIR = path.join(process.cwd(), "audits", "visual-qa", "screenshots");
const RESULT_PATH = path.join(process.cwd(), "audits", "visual-qa", "rendered-qa-result.json");

const defaultState = {
  practice_mode: null,
  attempt_status: "not_started",
  review_status: "not_opened",
  station_locked: false,
  current_stage: "reading",
  review_stage_index: 0,
  opened_reveal_categories: [],
  plan_explained: false,
  confidence_before: null,
  confidence_after: null,
  retry_planned: false,
  last_station: "Station 001",
  self_check_answers: {},
  safety_mirror_choice: null,
  selected_what_if: null,
  recall_flags: [],
  weak_part_selected: null,
  attempt_started_at: null,
  attempt_finished_at: null
};

function state(patch = {}) {
  return { ...defaultState, ...patch };
}

function inProgress(current_stage, patch = {}) {
  return state({
    practice_mode: "run_blind",
    attempt_status: "in_progress",
    review_status: "not_opened",
    current_stage,
    attempt_started_at: "2026-07-10T08:00:00.000Z",
    ...patch
  });
}

function locked(review_stage_index = 0, patch = {}) {
  return state({
    practice_mode: "run_blind",
    attempt_status: "station_finished",
    review_status: review_stage_index >= 9 ? "review_completed" : "review_opened",
    station_locked: true,
    current_stage: "locked",
    review_stage_index,
    opened_reveal_categories: ["pain_story", "associated_symptoms", "observations"],
    plan_explained: true,
    attempt_started_at: "2026-07-10T08:00:00.000Z",
    attempt_finished_at: "2026-07-10T08:08:00.000Z",
    ...patch
  });
}

async function prepare(page, shot) {
  await page.setViewportSize(shot.viewport || { width: 1280, height: 900 });
  await page.goto(`${ROOT}?qa=seed-${Date.now()}`, { waitUntil: "networkidle" });
  await page.evaluate(([key, value]) => {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  }, [STORAGE_KEY, shot.state]);
  await page.goto(`${ROOT}?qa=${Date.now()}${shot.hash}`, { waitUntil: "networkidle" });
  await page.waitForSelector("#view");
}

async function inspect(page) {
  return page.evaluate(() => {
    const text = document.body.innerText;
    const view = document.querySelector("#view");
    const rect = view ? view.getBoundingClientRect() : { width: 0, height: 0 };
    return {
      title: document.title,
      hash: location.hash,
      hasStationHeader: Boolean(document.querySelector(".station-header")),
      hasGenericNav: Boolean(document.querySelector(".nav")),
      reviewStageCards: document.querySelectorAll(".review-stage-card").length,
      actionCards: document.querySelectorAll(".action-card").length,
      responseCards: document.querySelectorAll(".response-card").length,
      journeyColumns: document.querySelectorAll(".journey-column").length,
      libraryColumns: document.querySelectorAll(".library-map > *").length,
      purposeCards: document.querySelectorAll(".purpose-card").length,
      progressRail: Boolean(document.querySelector(".progress-rail")),
      viewportWidth: window.innerWidth,
      viewportHeight: window.innerHeight,
      bodyHeight: document.body.scrollHeight,
      viewWidth: Math.round(rect.width),
      visibleText: text.slice(0, 2800)
    };
  });
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe"
  });
  const page = await browser.newPage();

  const shots = [
    { name: "home-first-time", hash: "#home", state: null },
    { name: "review-locked-before-finish", hash: "#review", state: state() },
    { name: "library-phase-pattern-station", hash: "#library", state: state() },
    { name: "station-purpose-selector", hash: "#library", state: state() },
    { name: "station-reading", hash: "#station", state: state({ practice_mode: "run_blind" }) },
    { name: "home-returning", hash: "#home", state: inProgress("ask_reveal") },
    { name: "station-patient-opening", hash: "#station", state: inProgress("patient_opening") },
    { name: "station-ask-reveal", hash: "#station", state: inProgress("ask_reveal", { opened_reveal_categories: ["pain_story", "associated_symptoms"] }) },
    { name: "station-examiner-findings", hash: "#station", state: inProgress("examiner_findings", { opened_reveal_categories: ["observations"] }) },
    { name: "station-plan-gate-before-unlock", hash: "#station", state: inProgress("plan_gate") },
    { name: "station-response-to-plan-after-unlock", hash: "#station", state: inProgress("response_to_plan", { plan_explained: true }) },
    { name: "station-finish-confirmation", hash: "#station", state: inProgress("finish_confirm", { plan_explained: true }) },
    { name: "station-locked-attempt", hash: "#station", state: locked() },
    { name: "review-recall-attempt", hash: "#review", state: locked(0) },
    { name: "review-self-check", hash: "#review", state: locked(1) },
    { name: "review-safety-mirror", hash: "#review", state: locked(2) },
    { name: "review-what-changed", hash: "#review", state: locked(3) },
    { name: "review-safe-version", hash: "#review", state: locked(4) },
    { name: "review-why-this-works-hold", hash: "#review", state: locked(5) },
    { name: "review-thinking-traps", hash: "#review", state: locked(6) },
    { name: "review-change-direction-hold", hash: "#review", state: locked(7) },
    { name: "review-what-if-paths", hash: "#review", state: locked(8) },
    { name: "review-retry-decision", hash: "#review", state: locked(9) },
    { name: "journey-map", hash: "#journey", state: locked(9) },
    { name: "phone-home", hash: "#home", state: inProgress("ask_reveal"), viewport: { width: 390, height: 844 } },
    { name: "phone-station", hash: "#station", state: inProgress("ask_reveal", { opened_reveal_categories: ["pain_story"] }), viewport: { width: 390, height: 844 } },
    { name: "phone-review", hash: "#review", state: locked(2), viewport: { width: 390, height: 844 } },
    { name: "phone-journey", hash: "#journey", state: locked(9), viewport: { width: 390, height: 844 } }
  ];

  const results = [];
  for (const shot of shots) {
    await prepare(page, shot);
    const file = path.join(OUT_DIR, `${shot.name}.png`);
    await page.screenshot({ path: file, fullPage: true });
    results.push({ name: shot.name, file, ...(await inspect(page)) });
  }

  await browser.close();
  const byName = (name) => results.find((item) => item.name === name);

  const checks = {
    homeFirstTimePrimaryOpenLibrary: byName("home-first-time").visibleText.includes("Open Library"),
    reviewLockedBeforeFinish: byName("review-locked-before-finish").visibleText.includes("Review locked"),
    libraryPhasePatternStation: byName("library-phase-pattern-station").libraryColumns === 3,
    purposeSelectorShowsModesAndHolds: byName("station-purpose-selector").purposeCards === 3 && byName("station-purpose-selector").visibleText.includes("Learn the road") && byName("station-purpose-selector").visibleText.includes("Practise with Hints") && byName("station-purpose-selector").visibleText.includes("Run blind") && byName("station-purpose-selector").visibleText.includes("HOLD"),
    stationHasNoGenericTopNav: results.filter((item) => item.name.startsWith("station-") && item.name !== "station-purpose-selector").every((item) => item.hasStationHeader && !item.hasGenericNav),
    stationHasProgressRail: results.filter((item) => item.name.startsWith("station-") && item.name !== "station-purpose-selector").every((item) => item.progressRail),
    stationActionCardsNotAccordions: byName("station-ask-reveal").actionCards >= 5,
    examinerFindingsCard: byName("station-examiner-findings").visibleText.includes("Examiner gives:"),
    responseToPlanGated: !byName("station-plan-gate-before-unlock").visibleText.includes("Response to your plan"),
    responseToPlanAfterUnlock: byName("station-response-to-plan-after-unlock").visibleText.includes("Response to your plan"),
    reviewStartsWithRecall: byName("review-recall-attempt").visibleText.includes("Recall your attempt"),
    reviewOneStagePerScreen: results.filter((item) => item.name.startsWith("review-") && item.name !== "review-locked-before-finish").every((item) => item.reviewStageCards === 1),
    heldMasteryStagesMarked: byName("review-why-this-works-hold").visibleText.includes("not available") && byName("review-change-direction-hold").visibleText.includes("not available"),
    journeyPathwayColumns: byName("journey-map").journeyColumns === 3,
    phoneViewsCaptured: results.filter((item) => item.name.startsWith("phone-")).length === 4
  };

  const output = {
    generated_at: new Date().toISOString(),
    checks,
    passed: Object.values(checks).every(Boolean),
    screenshots: results.map(({ name, file }) => ({ name, file })),
    observations: results.map(({ name, hash, viewportWidth, viewportHeight, bodyHeight, actionCards, responseCards, reviewStageCards, journeyColumns, libraryColumns, purposeCards }) => ({
      name,
      hash,
      viewportWidth,
      viewportHeight,
      bodyHeight,
      actionCards,
      responseCards,
      reviewStageCards,
      journeyColumns,
      libraryColumns,
      purposeCards
    }))
  };

  fs.writeFileSync(RESULT_PATH, `${JSON.stringify(output, null, 2)}\n`);
  console.log(JSON.stringify(output.checks, null, 2));
  console.log(`passed=${output.passed}`);
  console.log(`screenshots=${results.length}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
