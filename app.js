(function () {
  const CASE_PATH = "data/cases/case-001.json";
  const STORAGE_KEY = "clinical-pathway-case-001";

  const defaultState = {
    lastStation: null,
    attemptStatus: "Not started",
    reviewStatus: "Not started",
    retryNeeded: null,
    confidenceBefore: null,
    confidenceAfter: null,
    attemptStarted: false,
    attemptFinished: false,
    reviewOpened: false,
    stationLocked: false,
    planDiscussed: false,
    openedPanels: []
  };

  let caseData = null;
  let state = loadState();
  let timerId = null;
  let timerRemaining = 120;

  document.addEventListener("DOMContentLoaded", init);
  window.addEventListener("hashchange", render);

  async function init() {
    try {
      const response = await fetch(CASE_PATH);
      if (!response.ok) {
        throw new Error("Case file could not be loaded.");
      }
      caseData = await response.json();
      timerRemaining = caseData.station.reading_time.duration_seconds;
      if (!window.location.hash) {
        window.location.hash = "#home";
      } else {
        render();
      }
    } catch (error) {
      renderError(error);
    }
  }

  function loadState() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? { ...defaultState, ...JSON.parse(stored) } : { ...defaultState };
    } catch (_error) {
      return { ...defaultState };
    }
  }

  function saveState(nextState) {
    state = { ...state, ...nextState };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function render() {
    stopTimer();
    if (!caseData) {
      return;
    }

    const route = (window.location.hash || "#home").replace("#", "");
    const view = document.getElementById("view");

    if (route === "station") {
      renderStation(view);
      return;
    }

    view.className = "view";
    if (route === "library") {
      renderLibrary(view);
    } else if (route === "review") {
      renderReview(view);
    } else if (route === "journey") {
      renderJourney(view);
    } else {
      renderHome(view);
    }
  }

  function renderShell(title, subtitle, body) {
    return `
      <header class="topbar">
        <div>
          <h1 class="brand">${title}</h1>
          ${subtitle ? `<p class="subtitle">${subtitle}</p>` : ""}
        </div>
        <nav class="nav" aria-label="Main rooms">
          <a href="#home">Home</a>
          <a href="#library">Library</a>
          <a href="#station">Station</a>
          <a href="#review">Review</a>
          <a href="#journey">Journey</a>
        </nav>
      </header>
      ${body}
    `;
  }

  function renderHome(view) {
    const canReview = state.attemptFinished;
    const body = `
      <section class="layout-grid">
        <div class="panel">
          <p class="kicker">Clinical Pathway</p>
          <h2>Self-run clinical station practice.</h2>
          <p>Start the station, finish the attempt, then review the safer path.</p>
          <div class="home-actions">
            <a class="button" href="${state.reviewOpened ? "#review" : "#library"}">Continue journey</a>
            <a class="ghost-button" href="#library">Open library</a>
            <button class="ghost-button" type="button" data-action="retry-last">Retry last station</button>
            <a class="ghost-button" href="${canReview ? "#review" : "#journey"}" aria-disabled="${canReview ? "false" : "true"}">Review last attempt</a>
          </div>
        </div>
        <aside class="status-panel">
          <h2>Current state</h2>
          ${statusList()}
        </aside>
      </section>
    `;
    view.innerHTML = renderShell("Clinical Pathway", "Practise one station. Review it. Decide the next useful move.", body);
    bindCommonActions();
  }

  function renderLibrary(view) {
    const station = caseData.station;
    const body = `
      <section class="layout-grid">
        <article class="case-card">
          <p class="kicker">${station.display_condition_number}</p>
          <h2>${caseData.learner_title}</h2>
          <dl class="meta-list">
            <div class="meta-row">
              <dt>Phase</dt>
              <dd>${caseData.phase}</dd>
            </div>
            <div class="meta-row">
              <dt>Pattern</dt>
              <dd>${caseData.pattern}</dd>
            </div>
          </dl>
          <div class="case-actions">
            <a class="button" href="#station">Start station</a>
            <a class="ghost-button" href="#journey">View journey</a>
          </div>
        </article>
        <aside class="status-panel">
          <h2>Before you start</h2>
          <p class="small-text">Choose how ready you feel now. You can leave it blank.</p>
          ${choiceGroup("confidence-before", state.confidenceBefore, ["1", "2", "3", "4", "5"])}
        </aside>
      </section>
    `;
    view.innerHTML = renderShell("Library", "Choose the station to practise.", body);
    bindChoiceButtons();
  }

  function renderStation(view) {
    view.className = "view station-page";
    if (!state.attemptStarted && !state.attemptFinished) {
      saveState({
        attemptStarted: true,
        attemptStatus: "In progress",
        lastStation: caseData.station.display_condition_number
      });
    }

    const station = caseData.station;
    const visiblePanels = station.reveal_panels.filter((panel) => {
      if (panel.panel_id === station.plan_gate.unlocks_panel_id) {
        return state.planDiscussed;
      }
      return true;
    });

    view.innerHTML = `
      <article class="station-card">
        <p class="station-number">${station.display_condition_number}</p>
        <h1 class="station-title">${caseData.internal_title}</h1>

        <h2 class="station-heading">${station.candidate_information_and_tasks.heading}</h2>
        ${station.candidate_information_and_tasks.body.map((line) => `<p>${line}</p>`).join("")}
        <h2 class="station-heading">${station.candidate_information_and_tasks.tasks_heading}</h2>
        <ul class="task-list">
          ${station.candidate_information_and_tasks.tasks.map((task) => `<li>${task}</li>`).join("")}
        </ul>

        ${readingTimer(station)}
        <p class="patient-line"><strong>${station.patient_opening.speaker}:</strong> ${station.patient_opening.line}</p>

        <section class="reveal-grid" aria-label="Reveal panels">
          ${visiblePanels.map(renderRevealPanel).join("")}
        </section>

        ${state.stationLocked ? `<p class="locked-note">Station attempt locked. Review is open.</p>` : ""}
        ${state.planDiscussed || state.stationLocked ? "" : `<button class="ghost-button" type="button" data-action="discussed-plan">${station.plan_gate.button_label}</button>`}

        <div class="inline-actions">
          <button class="button" type="button" data-action="finish-station" ${state.stationLocked ? "disabled" : ""}>${station.finish_rule.button_label}</button>
        </div>
      </article>
    `;

    bindStationActions();
    if (!state.stationLocked) {
      startTimer();
    }
  }

  function readingTimer(station) {
    const prompts = station.reading_time.visible_prompt.join(" ");
    return `
      <section class="timer" aria-label="Reading timer">
        <div class="timer-time" id="timer">${formatTime(timerRemaining)}</div>
        <p>${prompts}</p>
      </section>
    `;
  }

  function renderRevealPanel(panel) {
    const isOpen = state.openedPanels.includes(panel.panel_id);
    return `
      <div class="reveal-panel">
        <button class="reveal-button" type="button" data-panel="${panel.panel_id}" aria-expanded="${isOpen}" ${state.stationLocked ? "disabled" : ""}>
          <span>${panel.label}</span>
          <span aria-hidden="true">${isOpen ? "-" : "+"}</span>
        </button>
        ${isOpen ? `<div class="reveal-content"><ul class="content-list">${panel.content.map((item) => `<li>${item}</li>`).join("")}</ul></div>` : ""}
      </div>
    `;
  }

  function renderReview(view) {
    if (!state.attemptFinished) {
      const body = `
        <section class="panel review-lock">
          <h2>Review locked</h2>
          <p>Finish the station first. Then review opens.</p>
          <div class="inline-actions">
            <a class="button" href="#station">Go to station</a>
            <a class="ghost-button" href="#journey">View journey</a>
          </div>
        </section>
      `;
      view.innerHTML = renderShell("Review", "This room opens after the station is finished.", body);
      return;
    }

    if (!state.reviewOpened) {
      saveState({ reviewOpened: true, reviewStatus: "Review opened" });
    }

    const sections = caseData.review.sections.map(renderReviewSection).join("");
    const body = `
      <section class="stack">
        ${sections}
        <section class="status-panel">
          <h2>After review</h2>
          <p class="small-text">Choose how ready you feel now. You can leave it blank.</p>
          ${choiceGroup("confidence-after", state.confidenceAfter, ["1", "2", "3", "4", "5"])}
          <div class="inline-actions">
            <button class="ghost-button" type="button" data-action="retry-needed">Try this part again</button>
            <button class="ghost-button" type="button" data-action="mark-reviewed">Mark reviewed</button>
            <a class="button" href="#journey">Open journey</a>
          </div>
        </section>
      </section>
    `;
    view.innerHTML = renderShell("Review", "Use the review to compare your attempt with the safer path.", body);
    bindChoiceButtons();
    bindCommonActions();
  }

  function renderReviewSection(section) {
    if (section.section_id === "result_mirror") {
      return `
        <section class="review-section">
          <h2>${section.title}</h2>
          <div class="mirror-grid">
            ${mirrorCard("Likely safe", "safe", section.content.likely_safe)}
            ${mirrorCard("Borderline", "borderline", section.content.borderline)}
            ${mirrorCard("Likely unsafe", "unsafe", section.content.likely_unsafe)}
          </div>
        </section>
      `;
    }

    if (section.section_id === "self_check") {
      return `
        <section class="review-section">
          <h2>${section.title}</h2>
          <h3>History</h3>
          <ul class="plain-list">${section.content.history_questions.map((item) => `<li>${item}</li>`).join("")}</ul>
          <h3>Management</h3>
          <ul class="plain-list">${section.content.management_questions.map((item) => `<li>${item}</li>`).join("")}</ul>
        </section>
      `;
    }

    if (section.section_id === "safe_version") {
      return `
        <section class="review-section">
          <h2>${section.title}</h2>
          <h3>Safe version</h3>
          ${section.content.short_station_version.map((item) => `<p>${item}</p>`).join("")}
          <h3>Rescue version</h3>
          ${section.content.rescue_version.map((item) => `<p>${item}</p>`).join("")}
        </section>
      `;
    }

    if (section.section_id === "thinking_traps") {
      return pairedSection(section, "trap", "safer_move", "Try this instead");
    }

    if (section.section_id === "what_if_paths") {
      return pairedSection(section, "path", "consequence", "Why it matters");
    }

    return `
      <section class="review-section">
        <h2>${section.title}</h2>
        <ul class="plain-list">${section.content.map((item) => `<li>${item}</li>`).join("")}</ul>
      </section>
    `;
  }

  function mirrorCard(label, className, items) {
    return `
      <article class="mirror-card ${className}">
        <h3>${label}</h3>
        <ul class="plain-list">${items.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
    `;
  }

  function pairedSection(section, firstKey, secondKey, secondLabel) {
    return `
      <section class="review-section">
        <h2>${section.title}</h2>
        <div class="paired-list">
          ${section.content.map((item) => `
            <div class="paired-item">
              <p><strong>${item[firstKey]}</strong></p>
              <p>${secondLabel}: ${item[secondKey]}</p>
            </div>
          `).join("")}
        </div>
      </section>
    `;
  }

  function renderJourney(view) {
    const body = `
      <section class="layout-grid">
        <article class="status-panel">
          <h2>Where am I?</h2>
          ${statusList()}
        </article>
        <aside class="panel">
          <h2>What to do now</h2>
          <p>${nextMove()}</p>
          <div class="inline-actions">
            <a class="button" href="${state.attemptFinished ? "#review" : "#station"}">${state.attemptFinished ? "Open review" : "Continue station"}</a>
            <button class="ghost-button" type="button" data-action="retry-last">Retry last station</button>
          </div>
        </aside>
      </section>
    `;
    view.innerHTML = renderShell("Journey", "Track the current station and choose the next useful move.", body);
    bindCommonActions();
  }

  function statusList() {
    return `
      <dl class="status-list">
        <div class="status-row">
          <dt>Last station</dt>
          <dd>${state.lastStation || caseData.station.display_condition_number}</dd>
        </div>
        <div class="status-row">
          <dt>Attempt status</dt>
          <dd>${state.attemptStatus}</dd>
        </div>
        <div class="status-row">
          <dt>Review status</dt>
          <dd>${state.reviewStatus}</dd>
        </div>
        <div class="status-row">
          <dt>Retry needed</dt>
          <dd>${state.retryNeeded === null ? "Not set" : state.retryNeeded ? "Retry planned" : "Reviewed"}</dd>
        </div>
        <div class="status-row">
          <dt>Confidence before</dt>
          <dd>${state.confidenceBefore || "Not set"}</dd>
        </div>
        <div class="status-row">
          <dt>Confidence after</dt>
          <dd>${state.confidenceAfter || "Not set"}</dd>
        </div>
      </dl>
    `;
  }

  function nextMove() {
    if (!state.attemptStarted) {
      return `Start ${caseData.station.display_condition_number}.`;
    }
    if (!state.attemptFinished) {
      return "Finish the live attempt before opening review.";
    }
    if (state.retryNeeded) {
      return "Try the station again with the review in mind.";
    }
    if (!state.reviewOpened) {
      return "Open review and compare the key safety steps.";
    }
    return "Review is open. Decide whether to retry the station.";
  }

  function choiceGroup(kind, selected, values) {
    return `
      <div class="choice-group" role="group" aria-label="${kind.replace("-", " ")}">
        ${values.map((value) => `
          <button class="choice-button" type="button" data-choice="${kind}" data-value="${value}" aria-pressed="${selected === value}">
            ${value}
          </button>
        `).join("")}
      </div>
    `;
  }

  function bindChoiceButtons() {
    document.querySelectorAll("[data-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        const kind = button.dataset.choice;
        if (kind === "confidence-before") {
          saveState({ confidenceBefore: button.dataset.value });
          render();
        }
        if (kind === "confidence-after") {
          saveState({ confidenceAfter: button.dataset.value });
          render();
        }
      });
    });
  }

  function bindCommonActions() {
    document.querySelectorAll("[data-action='retry-last']").forEach((button) => {
      button.addEventListener("click", () => {
        timerRemaining = caseData.station.reading_time.duration_seconds;
        saveState({
          attemptStatus: "In progress",
          reviewStatus: "Not started",
          retryNeeded: true,
          attemptStarted: true,
          attemptFinished: false,
          reviewOpened: false,
          stationLocked: false,
          planDiscussed: false,
          openedPanels: []
        });
        window.location.hash = "#station";
      });
    });

    document.querySelectorAll("[data-action='retry-needed']").forEach((button) => {
      button.addEventListener("click", () => {
        saveState({ retryNeeded: true, reviewStatus: "Retry planned" });
        render();
      });
    });

    document.querySelectorAll("[data-action='mark-reviewed']").forEach((button) => {
      button.addEventListener("click", () => {
        saveState({ retryNeeded: false, reviewStatus: "Reviewed" });
        render();
      });
    });
  }

  function bindStationActions() {
    document.querySelectorAll("[data-panel]").forEach((button) => {
      button.addEventListener("click", () => {
        if (state.stationLocked) {
          return;
        }
        const panelId = button.dataset.panel;
        const openedPanels = state.openedPanels.includes(panelId)
          ? state.openedPanels.filter((id) => id !== panelId)
          : [...state.openedPanels, panelId];
        saveState({ openedPanels });
        render();
      });
    });

    const planButton = document.querySelector("[data-action='discussed-plan']");
    if (planButton) {
      planButton.addEventListener("click", () => {
        if (!state.stationLocked) {
          saveState({ planDiscussed: true });
          render();
        }
      });
    }

    const finishButton = document.querySelector("[data-action='finish-station']");
    if (finishButton) {
      finishButton.addEventListener("click", () => {
        saveState({
          attemptStatus: "Station finished",
          reviewStatus: "Review opened",
          attemptFinished: true,
          reviewOpened: true,
          stationLocked: true,
          lastStation: caseData.station.display_condition_number
        });
        window.location.hash = "#review";
      });
    }
  }

  function startTimer() {
    const timer = document.getElementById("timer");
    if (!timer) {
      return;
    }
    timer.textContent = formatTime(timerRemaining);
    timerId = window.setInterval(() => {
      timerRemaining = Math.max(0, timerRemaining - 1);
      timer.textContent = formatTime(timerRemaining);
      if (timerRemaining === 0) {
        stopTimer();
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
    const remainingSeconds = (seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainingSeconds}`;
  }

  function renderError(error) {
    const view = document.getElementById("view");
    view.innerHTML = `
      <section class="panel">
        <h1>Clinical Pathway</h1>
        <p class="error">${error.message}</p>
      </section>
    `;
  }
})();
