(function () {
  const CASE_PATH = "data/cases/case-001.json";
  const KEY = "clinical-pathway-v2-case-001";
  const PLAN_LABEL = "I have explained my plan to the patient";
  const STATION_RAIL = ["Read", "Start", "Ask", "Findings", "Plan", "Finish", "Review"];
  const REVIEW_RAIL = ["Recall your attempt", "Self-check", "Safety mirror", "What changed", "Safe version", "Why this works", "Thinking traps", "Change direction safely", "What-if paths", "Retry decision"];
  const DEFAULTS = {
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
    last_station: null,
    self_check_answers: {},
    safety_mirror_choice: null,
    selected_what_if: null,
    recall_flags: [],
    weak_part_selected: null,
    attempt_started_at: null,
    attempt_finished_at: null
  };

  let data = null;
  let state = readState();
  let readingLeft = 120;
  let attemptSeconds = 0;
  let timerId = null;

  document.addEventListener("DOMContentLoaded", init);
  window.addEventListener("hashchange", render);

  async function init() {
    try {
      const response = await fetch(CASE_PATH, { cache: "no-store" });
      if (!response.ok) throw new Error(`Could not load ${CASE_PATH}`);
      data = await response.json();
      readingLeft = data.station.reading_time.duration_seconds;
      if (!location.hash) location.hash = "#home";
      else render();
    } catch (error) {
      document.querySelector("#view").innerHTML = `<section class="locked-review"><h1>Clinical Pathway</h1><p class="error">${html(error.message)}</p></section>`;
    }
  }

  function readState() {
    try {
      return { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
    } catch (_error) {
      return { ...DEFAULTS };
    }
  }

  function save(patch, rerender = true) {
    state = { ...state, ...patch };
    localStorage.setItem(KEY, JSON.stringify(state));
    if (rerender) render();
  }

  function render() {
    if (timerId) clearInterval(timerId);
    if (!data) return;
    const view = document.querySelector("#view");
    const route = (location.hash || "#home").slice(1);
    if (route === "station") return renderStation(view);
    if (route === "library") return renderRoom(view, "Library", "Choose a station.", renderLibrary());
    if (route === "review") return renderReview(view);
    if (route === "journey") return renderRoom(view, "Journey", "Your pathway map.", renderJourney());
    return renderRoom(view, "Clinical Pathway", "Practise clinical stations.", renderHome());
  }

  function renderRoom(view, title, subtitle, body) {
    view.className = "view";
    view.innerHTML = `
      <header class="topbar">
        <div><p class="eyebrow">Clinical Pathway</p><h1>${html(title)}</h1><p>${html(subtitle)}</p></div>
        <nav class="nav" aria-label="Rooms"><a href="#home">Home</a><a href="#library">Library</a><a href="#review">Review</a><a href="#journey">Journey</a></nav>
      </header>${body}`;
    bind();
  }

  function renderHome() {
    const action = homeAction();
    return `
      <section class="home-room">
        <article class="home-lead">
          <span class="eyebrow">Self-run simulator</span>
          <h2>Speak the attempt. Then review the safer path.</h2>
          <p>Choose the station, run it aloud, reveal information after asking, and finish before Review opens.</p>
          <div class="action-row">
            <a class="button primary" href="${action.href}">${action.label}</a>
            <a class="button secondary" href="#journey">View Journey</a>
            <button class="button secondary ${state.station_locked ? "" : "is-hidden"}" type="button" data-action="retry">Retry last station</button>
            <a class="button secondary ${state.station_locked ? "" : "is-disabled"}" href="${state.station_locked ? "#review" : "#home"}">Review last attempt</a>
          </div>
        </article>
        <aside class="home-status">
          <h2>${state.attempt_status === "not_started" ? "Ready to begin" : "Current station"}</h2>
          <div class="status-strip">${pill("Station", state.last_station || stationNo())}${pill("Practice", modeLabel(state.practice_mode))}${pill("Attempt", attemptLabel())}${pill("Review", reviewLabel())}</div>
          <p class="next-move">${html(nextMove())}</p>
        </aside>
      </section>`;
  }

  function renderLibrary() {
    return `
      <section class="library-map" aria-label="Library pathway">
        <article class="path-column"><span>Phase</span><h2>${html(data.phase)}</h2><p>Active phase for this prototype.</p></article>
        <article class="path-column"><span>Pattern</span><h2>${html(data.pattern)}</h2><p>More patterns can sit here later.</p></article>
        <article class="station-entry">
          <span>${html(stationNo())}</span><h2>${html(data.learner_title)}</h2>
          <dl><div><dt>Type</dt><dd>${html(data.station_type)}</dd></div><div><dt>Status</dt><dd>${html(attemptLabel())}</dd></div></dl>
        </article>
      </section>
      <section class="purpose-panel">
        <div>
          <span class="eyebrow">Practice purpose</span>
          <h2>How do you want to practise this station?</h2>
        </div>
        <div class="purpose-grid">
          ${purposeCard("learn_road", "Learn the road", "See the safe run and understand why it works.", false, "HOLD: approved Gold Run, Logic Track, Road Map, recovery pathway, and practice segments are not present in the canonical case file.")}
          ${purposeCard("with_hints", "Practise with Hints", "Speak through the station with support available.", false, "HOLD: approved Hints or roadmap content is not present in the canonical case file.")}
          ${purposeCard("run_blind", "Run blind", "Try the station without seeing the teaching.", true, "2-minute reading screen and 8-minute attempt.")}
        </div>
      </section>`;
  }

  function renderStation(view) {
    view.className = "view station-view";
    if (state.station_locked) return renderLockedStation(view);
    if (state.current_stage === "patient_opening") renderPatient(view);
    else if (state.current_stage === "ask_reveal") renderAsk(view);
    else if (state.current_stage === "examiner_findings") renderFindings(view);
    else if (state.current_stage === "plan_gate") renderPlan(view);
    else if (state.current_stage === "response_to_plan") renderPlanResponse(view);
    else if (state.current_stage === "finish_confirm") renderFinish(view);
    else renderReading(view);
    bind();
  }

  function stationHeader(stage) {
    return `
      <header class="station-header">
        <div><p class="eyebrow">Clinical Pathway</p><h1>${html(stationNo())}</h1><p>${html(modeLabel(state.practice_mode))} · ${html(stage)}</p></div>
        ${state.attempt_status === "in_progress" ? `<div class="station-clock"><span>Attempt</span><strong id="attempt-timer">${formatTime(attemptSeconds)}</strong></div><a class="button secondary" href="#home">Leave attempt</a>` : ""}
      </header>
      <ol class="progress-rail" aria-label="Station progress">${STATION_RAIL.map((item) => `<li class="${item === stage ? "is-active" : ""}">${html(item)}</li>`).join("")}</ol>`;
  }

  function renderReading(view) {
    view.innerHTML = `
      ${stationHeader("Read")}
      <main class="station-stage reading-stage">
        <section class="station-card"><p class="station-number">${html(stationNo())}</p><h2>${html(data.internal_title)}</h2>${candidateCard()}</section>
        <aside class="reading-panel"><span class="timer-label">Reading timer</span><strong id="reading-timer">${formatTime(readingLeft)}</strong><p>${html(modeLabel(state.practice_mode || "run_blind"))}</p>${list(data.station.reading_time.visible_prompt)}<button class="button primary full-width" type="button" data-action="start-station">Start station</button></aside>
      </main>`;
    timerId = setInterval(() => {
      readingLeft = Math.max(0, readingLeft - 1);
      const timer = document.querySelector("#reading-timer");
      if (timer) timer.textContent = formatTime(readingLeft);
      if (readingLeft === 0) clearInterval(timerId);
    }, 1000);
  }

  function renderPatient(view) {
    view.innerHTML = `${stationHeader("Start")}<main class="station-stage single-stage"><section class="patient-moment"><span class="eyebrow">${html(data.station.patient_opening.speaker)} says:</span><blockquote>"${html(clean(data.station.patient_opening.line))}"</blockquote></section><section class="stage-actions"><p>Speak your opening and first focused questions aloud.</p><button class="button primary" type="button" data-action="go-stage" data-stage="ask_reveal">Start asking</button></section></main>`;
    attemptTimer();
  }

  function renderAsk(view) {
    view.innerHTML = `${stationHeader("Ask")}<main class="station-stage"><section class="stage-intro"><span class="eyebrow">Speak aloud first</span><h2>Click what you asked.</h2><p>Open only the information that matches your spoken question.</p></section><section class="action-card-grid">${historyPanels().map((panel) => actionCard(panel, "David says:")).join("")}</section><section class="stage-actions"><button class="button primary" type="button" data-action="go-stage" data-stage="examiner_findings">Ask for examination findings</button><button class="button secondary" type="button" data-action="go-stage" data-stage="plan_gate">Discuss your plan</button></section></main>`;
    attemptTimer();
  }

  function renderFindings(view) {
    view.innerHTML = `${stationHeader("Findings")}<main class="station-stage"><section class="stage-intro"><span class="eyebrow">Examiner findings area</span><h2>Ask for the findings you need.</h2><p>Speak the request aloud, then reveal the examiner card.</p></section><section class="action-card-grid one-up">${actionCard(panelById("observations"), "Examiner gives:")}</section><section class="stage-actions"><button class="button secondary" type="button" data-action="go-stage" data-stage="ask_reveal">Back to history</button><button class="button primary" type="button" data-action="go-stage" data-stage="plan_gate">Discuss your plan</button></section></main>`;
    attemptTimer();
  }

  function renderPlan(view) {
    view.innerHTML = `${stationHeader("Plan")}<main class="station-stage single-stage"><section class="plan-gate"><span class="eyebrow">Plan discussion gate</span><h2>Explain your concern and plan aloud.</h2><p>David's response stays hidden until you have explained your plan to him.</p><button class="button primary" type="button" data-action="explain-plan">${PLAN_LABEL}</button></section><section class="stage-actions"><button class="button secondary" type="button" data-action="go-stage" data-stage="ask_reveal">Return to questions</button></section></main>`;
    attemptTimer();
  }

  function renderPlanResponse(view) {
    const response = panelById(data.station.plan_gate.unlocks_panel_id);
    view.innerHTML = `${stationHeader("Plan")}<main class="station-stage single-stage"><section class="response-card patient-response"><span class="eyebrow">David says:</span><h2>${html(response.label)}</h2>${list(response.content.map((item) => `"${clean(item)}"`))}</section><section class="stage-actions"><button class="button secondary" type="button" data-action="go-stage" data-stage="ask_reveal">Return to station</button><button class="button primary" type="button" data-action="go-stage" data-stage="finish_confirm">Finish station</button></section></main>`;
    attemptTimer();
  }

  function renderFinish(view) {
    view.innerHTML = `${stationHeader("Finish")}<main class="station-stage single-stage"><section class="finish-confirm"><span class="eyebrow">Finish station</span><h2>Finish this attempt?</h2><p>After this, the station will lock and Review will open.</p><div class="action-row"><button class="button danger" type="button" data-action="finish-open-review">Finish and open Review</button><button class="button secondary" type="button" data-action="go-stage" data-stage="ask_reveal">Return to station</button></div></section></main>`;
    attemptTimer();
  }

  function renderLockedStation(view) {
    view.innerHTML = `${stationHeader("Review")}<main class="station-stage single-stage"><section class="locked-attempt"><span class="eyebrow">${html(stationNo())}</span><h2>Station attempt locked.</h2><p>The live attempt is finished. Review is open.</p><a class="button primary" href="#review">Open Review</a></section></main>`;
  }

  function actionCard(panel, responseLabel) {
    const open = state.opened_reveal_categories.includes(panel.panel_id);
    return `<article class="action-card ${open ? "is-open" : ""}"><div><span class="eyebrow">Clinical action</span><h3>${html(panel.label)}</h3></div><button class="button secondary" type="button" data-action="toggle-panel" data-panel="${html(panel.panel_id)}">${open ? "Hide response" : "Reveal response"}</button>${open ? `<section class="response-card"><span>${html(responseLabel)}</span>${list(panel.content.map(clean))}</section>` : ""}</article>`;
  }

  function renderReview(view) {
    if (!state.station_locked) return renderRoom(view, "Review", "Locked until Finish station.", `<section class="locked-review"><h2>Review locked.</h2><p>Finish the station first. Review opens after the live attempt is complete.</p><a class="button primary" href="#station">Go to Station</a></section>`);
    if (state.review_status === "not_opened") save({ review_status: "review_opened" }, false);
    if (state.review_stage_index === REVIEW_RAIL.length - 1 && !["review_completed", "retry_planned"].includes(state.review_status)) save({ review_status: "review_completed" }, false);
    const index = clamp(state.review_stage_index, 0, REVIEW_RAIL.length - 1);
    return renderRoom(view, "Review", "One stage at a time.", `<section class="review-shell"><aside class="review-rail" aria-label="Review stages">${REVIEW_RAIL.map((stage, i) => `<button class="${i === index ? "is-active" : ""}" type="button" data-action="review-stage" data-index="${i}"><span>${i + 1}</span>${html(stage)}</button>`).join("")}</aside><main class="review-panel">${reviewStage(index)}<div class="review-nav"><button class="button secondary" type="button" data-action="review-prev" ${index === 0 ? "disabled" : ""}>Back</button><button class="button primary" type="button" data-action="review-next" ${index === REVIEW_RAIL.length - 1 ? "disabled" : ""}>Next</button></div></main></section>`);
  }

  function reviewStage(index) {
    if (index === 0) return recallAttempt();
    if (index === 1) return selfCheck();
    if (index === 2) return safetyMirror();
    if (index === 3) return `<article class="review-stage-card"><span class="eyebrow">What changed</span><h2>What changed</h2>${list(reviewSection("what_changed").content)}</article>`;
    if (index === 4) return safeVersion();
    if (index === 5) return unavailableStage("Why this works", "Approved Logic Track content is not available in the canonical Case 001 file.");
    if (index === 6) return traps();
    if (index === 7) return unavailableStage("Change direction safely", "Approved recovery pathway content is not available in the canonical Case 001 file.");
    if (index === 8) return whatIf();
    return `<article class="review-stage-card"><span class="eyebrow">Retry decision</span><h2>Choose the next practice.</h2><div class="retry-grid"><button class="button secondary" type="button" data-action="retry">Retry blind</button><button class="button secondary" type="button" disabled>Retry with Hints - HOLD</button><button class="button secondary" type="button" disabled>Practise weak part - HOLD</button><a class="button primary" href="#journey">Return to Journey</a></div></article>`;
  }

  function recallAttempt() {
    const prompts = ["I recognised the danger early.", "I was unsure when to escalate.", "I explained the risk clearly.", "I lost the sequence.", "I changed direction when the story changed.", "I stayed with my first idea too long."];
    return `<article class="review-stage-card"><span class="eyebrow">Recall your attempt</span><h2>Start with what you remember.</h2><p>Choose any that match your run.</p><div class="recall-grid">${prompts.map((prompt) => `<button class="${state.recall_flags.includes(prompt) ? "is-selected" : ""}" type="button" data-action="recall-flag" data-value="${html(prompt)}">${html(prompt)}</button>`).join("")}</div></article>`;
  }

  function selfCheck() {
    const section = reviewSection("self_check");
    const questions = [...section.content.history_questions, ...section.content.management_questions];
    return `<article class="review-stage-card"><span class="eyebrow">Self-check</span><h2>Check your attempt.</h2><div class="self-check-list">${questions.map((question, i) => `<section><p>${html(clean(question))}</p><div class="segmented">${["Yes", "Not sure", "Missed"].map((value) => `<button class="${state.self_check_answers[`q${i}`] === value ? "is-selected" : ""}" type="button" data-action="self-check" data-key="q${i}" data-value="${value}">${value}</button>`).join("")}</div></section>`).join("")}</div></article>`;
  }

  function safetyMirror() {
    const content = reviewSection("result_mirror").content;
    return `<article class="review-stage-card"><span class="eyebrow">Safety mirror</span><h2>Choose the closest mirror.</h2><div class="mirror-grid">${mirror("Likely safe", "likely_safe", content.likely_safe)}${mirror("Borderline", "borderline", content.borderline)}${mirror("Likely unsafe", "likely_unsafe", content.likely_unsafe)}</div></article>`;
  }

  function mirror(label, value, items) {
    return `<button class="mirror-card ${state.safety_mirror_choice === value ? "is-selected" : ""}" type="button" data-action="safety-choice" data-value="${value}"><strong>${html(label)}</strong>${list(items)}</button>`;
  }

  function safeVersion() {
    const content = reviewSection("safe_version").content;
    return `<article class="review-stage-card"><span class="eyebrow">See the safe run</span><h2>Practise the safer words.</h2><div class="safe-version-grid"><section><h3>Short safe version</h3>${paragraphs(content.short_station_version)}</section><section><h3>Full Gold Run</h3><p>Approved Full Gold Run content is not available in the canonical Case 001 file.</p></section><section><h3>Rescue version</h3>${paragraphs(content.rescue_version)}</section></div></article>`;
  }

  function traps() {
    return `<article class="review-stage-card"><span class="eyebrow">Thinking traps</span><h2>Notice the common trap.</h2><div class="trap-grid">${reviewSection("thinking_traps").content.map((item) => `<section><h3>${html(clean(item.trap))}</h3><p>${html(clean(item.safer_move))}</p></section>`).join("")}</div></article>`;
  }

  function whatIf() {
    return `<article class="review-stage-card"><span class="eyebrow">What-if paths</span><h2>Choose a path to inspect.</h2><div class="what-if-grid">${reviewSection("what_if_paths").content.map((item, i) => `<button class="${state.selected_what_if === i ? "is-selected" : ""}" type="button" data-action="what-if" data-index="${i}"><strong>${html(clean(item.path))}</strong>${state.selected_what_if === i ? `<span>${html(clean(item.consequence))}</span>` : ""}</button>`).join("")}</div></article>`;
  }

  function unavailableStage(title, message) {
    return `<article class="review-stage-card"><span class="eyebrow">${html(title)}</span><h2>This part is not available yet.</h2><p>${html(message)}</p><p>The site will not invent missing clinical teaching content.</p></article>`;
  }

  function renderJourney() {
    return `<section class="journey-map"><article class="journey-column"><span>Phase</span><h2>${html(data.phase)}</h2>${tag("Active")}</article><article class="journey-column"><span>Pattern</span><h2>${html(data.pattern)}</h2>${tag("In progress")}</article><article class="journey-column"><span>Station</span><h2>${html(stationNo())}: ${html(data.learner_title)}</h2>${tag(journeyTag())}</article></section><section class="journey-next"><div><h2>Next useful move</h2><p>${html(nextMove())}</p></div><a class="button primary" href="${nextHref()}">${html(nextLabel())}</a></section><section class="evidence-panel"><h2>Practice evidence</h2><div class="status-strip">${pill("Safe run", "HOLD")}${pill("Hints", "HOLD")}${pill("Blind run", state.attempt_status === "station_finished" ? "Blind run completed" : state.attempt_status === "in_progress" ? "Blind run started" : "Not started")}${pill("Review", reviewLabel())}${pill("Weak part", state.weak_part_selected || "Not selected")}</div></section><section class="confidence-panel"><div><h2>Confidence movement</h2><p>Before: ${html(confidenceText(state.confidence_before))}</p><p>After review: ${html(confidenceText(state.confidence_after))}</p></div><div class="confidence-controls">${confidenceButtons("confidence_before", state.confidence_before, "Before")}${confidenceButtons("confidence_after", state.confidence_after, "After")}</div></section>`;
  }

  function bind() {
    document.querySelectorAll("[data-action='start-station']").forEach((button) => button.addEventListener("click", () => {
      attemptSeconds = 0;
      save({ practice_mode: state.practice_mode || "run_blind", attempt_status: "in_progress", review_status: "not_opened", station_locked: false, current_stage: "patient_opening", plan_explained: false, retry_planned: false, opened_reveal_categories: [], last_station: stationNo(), attempt_started_at: new Date().toISOString(), attempt_finished_at: null });
    }));
    document.querySelectorAll("[data-action='select-mode']").forEach((button) => button.addEventListener("click", () => {
      readingLeft = data.station.reading_time.duration_seconds;
      attemptSeconds = 0;
      save({ practice_mode: button.dataset.mode, attempt_status: "not_started", review_status: "not_opened", station_locked: false, current_stage: "reading", review_stage_index: 0, last_station: stationNo(), retry_planned: false, opened_reveal_categories: [], plan_explained: false }, false);
      location.hash = "#station";
    }));
    document.querySelectorAll("[data-action='go-stage']").forEach((button) => button.addEventListener("click", () => save({ current_stage: button.dataset.stage })));
    document.querySelectorAll("[data-action='toggle-panel']").forEach((button) => button.addEventListener("click", () => {
      const id = button.dataset.panel;
      save({ opened_reveal_categories: state.opened_reveal_categories.includes(id) ? state.opened_reveal_categories.filter((item) => item !== id) : [...state.opened_reveal_categories, id] });
    }));
    document.querySelectorAll("[data-action='explain-plan']").forEach((button) => button.addEventListener("click", () => save({ plan_explained: true, current_stage: "response_to_plan" })));
    document.querySelectorAll("[data-action='finish-open-review']").forEach((button) => button.addEventListener("click", () => {
      save({ attempt_status: "station_finished", review_status: "review_opened", station_locked: true, current_stage: "locked", review_stage_index: 0, attempt_finished_at: new Date().toISOString() }, false);
      location.hash = "#review";
    }));
    document.querySelectorAll("[data-action='review-stage']").forEach((button) => button.addEventListener("click", () => save({ review_stage_index: Number(button.dataset.index) })));
    document.querySelectorAll("[data-action='review-prev']").forEach((button) => button.addEventListener("click", () => save({ review_stage_index: Math.max(0, state.review_stage_index - 1), review_status: state.review_status === "review_opened" ? "review_in_progress" : state.review_status })));
    document.querySelectorAll("[data-action='review-next']").forEach((button) => button.addEventListener("click", () => save({ review_stage_index: Math.min(REVIEW_RAIL.length - 1, state.review_stage_index + 1), review_status: state.review_stage_index + 1 >= REVIEW_RAIL.length - 1 ? "review_completed" : "review_in_progress" })));
    document.querySelectorAll("[data-action='recall-flag']").forEach((button) => button.addEventListener("click", () => {
      const value = button.dataset.value;
      save({ recall_flags: state.recall_flags.includes(value) ? state.recall_flags.filter((item) => item !== value) : [...state.recall_flags, value] });
    }));
    document.querySelectorAll("[data-action='self-check']").forEach((button) => button.addEventListener("click", () => save({ self_check_answers: { ...state.self_check_answers, [button.dataset.key]: button.dataset.value } })));
    document.querySelectorAll("[data-action='safety-choice']").forEach((button) => button.addEventListener("click", () => save({ safety_mirror_choice: button.dataset.value })));
    document.querySelectorAll("[data-action='what-if']").forEach((button) => button.addEventListener("click", () => save({ selected_what_if: Number(button.dataset.index) })));
    document.querySelectorAll("[data-action='retry']").forEach((button) => button.addEventListener("click", () => {
      readingLeft = data.station.reading_time.duration_seconds;
      attemptSeconds = 0;
      save({ practice_mode: "run_blind", attempt_status: "not_started", review_status: "retry_planned", station_locked: false, current_stage: "reading", opened_reveal_categories: [], plan_explained: false, retry_planned: true, self_check_answers: {}, safety_mirror_choice: null, selected_what_if: null, recall_flags: [], attempt_started_at: null, attempt_finished_at: null }, false);
      location.hash = "#station";
    }));
    document.querySelectorAll("[data-confidence]").forEach((button) => button.addEventListener("click", () => save({ [button.dataset.confidence]: button.dataset.value })));
  }

  function candidateCard() {
    const card = data.station.candidate_information_and_tasks;
    return `<h3>Candidate Information</h3>${card.body.map((line) => `<p>${html(clean(line))}</p>`).join("")}<h3>Tasks</h3>${list(card.tasks)}`;
  }
  function purposeCard(mode, title, description, enabled, note) {
    if (!enabled) {
      return `<article class="purpose-card is-held"><span class="tag">HOLD</span><h3>${html(title)}</h3><p>${html(description)}</p><p>${html(note)}</p></article>`;
    }
    return `<article class="purpose-card"><span class="tag">Available</span><h3>${html(title)}</h3><p>${html(description)}</p><p>${html(note)}</p><button class="button primary" type="button" data-action="select-mode" data-mode="${html(mode)}">Start ${html(title)}</button></article>`;
  }
  function historyPanels() {
    const hidden = new Set(["observations", data.station.plan_gate.unlocks_panel_id]);
    return data.station.reveal_panels.filter((panel) => !hidden.has(panel.panel_id));
  }
  function panelById(id) { return data.station.reveal_panels.find((panel) => panel.panel_id === id); }
  function reviewSection(id) { return data.review.sections.find((section) => section.section_id === id); }
  function stationNo() { return data.station.display_condition_number; }
  function homeAction() {
    if (state.attempt_status === "in_progress" && !state.station_locked) return { label: state.practice_mode === "with_hints" ? "Resume guided practice" : "Resume attempt", href: "#station" };
    if (state.station_locked && !["review_completed", "retry_planned"].includes(state.review_status)) return { label: "Continue Review", href: "#review" };
    if (state.weak_part_selected) return { label: "Practise weak part", href: "#journey" };
    if (state.retry_planned) return { label: "Retry station", href: "#station" };
    if (state.review_status === "review_completed" && !state.retry_planned) return { label: "Open Journey", href: "#journey" };
    return { label: "Open Library", href: "#library" };
  }
  function nextHref() {
    if ((state.attempt_status === "in_progress" && !state.station_locked) || state.retry_planned) return "#station";
    if (state.station_locked && state.review_status !== "review_completed") return "#review";
    if (state.review_status === "review_completed") return "#library";
    return "#library";
  }
  function nextLabel() {
    if (state.attempt_status === "in_progress" && !state.station_locked) return "Resume station";
    if (state.retry_planned) return "Retry station";
    if (state.station_locked && state.review_status !== "review_completed") return "Open Review";
    if (state.review_status === "review_completed") return "Open next station";
    return "Open Library";
  }
  function nextMove() {
    if (state.attempt_status === "in_progress" && !state.station_locked) return "Resume station.";
    if (state.retry_planned) return "Retry station.";
    if (state.station_locked && state.review_status !== "review_completed") return "Open Review.";
    if (state.review_status === "review_completed") return "Open next station in the same pattern.";
    return "Open Library.";
  }
  function attemptLabel() { return state.attempt_status === "in_progress" ? "In progress" : state.attempt_status === "station_finished" ? "Station finished" : "Not started"; }
  function reviewLabel() {
    if (state.review_status === "review_completed") return "Review completed";
    if (["review_in_progress", "review_opened"].includes(state.review_status)) return "Review opened";
    if (state.review_status === "retry_planned") return "Retry planned";
    return "Not started";
  }
  function journeyTag() {
    if (state.retry_planned) return "Retry planned";
    if (state.review_status === "review_completed") return "Review completed";
    if (["review_opened", "review_in_progress"].includes(state.review_status)) return "Review opened";
    if (state.attempt_status === "station_finished") return "Station finished";
    if (state.attempt_status === "in_progress") return state.practice_mode === "run_blind" ? "Blind run started" : "In progress";
    return "Not started";
  }
  function modeLabel(mode) {
    if (mode === "learn_road") return "Learn the road";
    if (mode === "with_hints") return "Practise with Hints";
    if (mode === "run_blind") return "Run blind";
    return "Not selected";
  }
  function confidenceButtons(field, selected, label) {
    return `<div><span>${html(label)}</span><div class="segmented">${["unsure", "forming", "clearer"].map((value) => `<button class="${selected === value ? "is-selected" : ""}" type="button" data-confidence="${field}" data-value="${value}">${confidenceText(value)}</button>`).join("")}</div></div>`;
  }
  function confidenceText(value) { return value === "forming" ? "forming" : value === "clearer" ? "clearer" : "unsure"; }
  function pill(label, value) { return `<span><strong>${html(label)}</strong>${html(value)}</span>`; }
  function tag(value) { return `<span class="tag">${html(value)}</span>`; }
  function list(items) { return `<ul>${items.map((item) => `<li>${html(clean(item))}</li>`).join("")}</ul>`; }
  function paragraphs(items) { return items.map((item) => `<p>${html(clean(item))}</p>`).join(""); }
  function clamp(value, min, max) { return Math.min(max, Math.max(min, value)); }
  function attemptTimer() {
    const timer = document.querySelector("#attempt-timer");
    if (!timer) return;
    timerId = setInterval(() => { attemptSeconds += 1; timer.textContent = formatTime(attemptSeconds); }, 1000);
  }
  function formatTime(seconds) {
    return `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;
  }
  function clean(value) { return String(value).replace(/\u00c2/g, ""); }
  function html(value) {
    return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
  }
})();
