# AGENTS.md

## Read first

Before making code changes, read these files:

1. `docs/PROJECT_RULES.md`
2. `docs/CASE_001_SPEC.md`
3. `docs/ACCEPTANCE_CHECKLIST.md`
4. `data/cases/case-001.json`

Follow them exactly.

## Current task

Build the Case 001 Clinical Pathway prototype.

This is a prototype repository.
Build one reusable station engine.
Load Case 001 from JSON.
Do not build 160 cases.
Do not generate Case 002.

## Site name

Learner-facing site name:

Clinical Pathway

## Learner-facing restrictions

Do not mention AMC anywhere in learner-facing UI.

Do not add:
- voice recognition
- voice scoring
- required typing
- automatic clinical scoring
- badges
- XP
- streaks
- confetti
- reward animations
- gamification
- user accounts

The site is a structured self-run simulation.
It is not an AI examiner.

## Use the existing stack

First inspect the repository.

If the repo is empty or simple, build a plain static website.

Preferred static structure:

- `index.html`
- `styles.css`
- `app.js`
- `data/cases/case-001.json`
- `docs/`

Do not migrate to React, Next, Vite, or another framework unless the repo already uses it or there is a clear need.

## Core rooms

Build these learner-facing rooms:

1. Home
2. Library
3. Station
4. Review
5. Journey

Core flow:

Home → Library → Station → Finish station → Review → Journey

## Station rule

The Station must feel like a live attempt.

Before Finish station, show only:
- station number
- station title
- Candidate Information and Tasks
- reading timer
- patient opening line
- broad reveal panels
- Finish station button

Before Finish station, hide:
- review
- result mirror
- safe version
- thinking traps
- what-if paths
- critical errors
- hidden guide
- diagnosis
- teaching notes

## Review rule

Review is locked until the learner clicks Finish station.

When Finish station is clicked:
- mark `attempt_finished = true`
- lock the station attempt
- unlock Review
- navigate to Review
- update Journey state

Do not allow editing the finished attempt.

## Case data

Case 001 must be loaded from JSON.

If using static HTML/JS, use:

`data/cases/case-001.json`

Do not hard-code Case 001 directly into UI components.
The UI must be reusable for future case JSON files.

## Special Case 001 unlock rule

The panel labelled “Response to your plan” must not appear during early history.

It must unlock only after the learner clicks:

“I have discussed my plan.”

## Storage

Use localStorage for prototype Journey state if needed.

Track:
- last station
- attempt status
- review status
- retry needed
- confidence before
- confidence after

## QA requirement

After coding:

1. Run any available build or test command.
2. If there is no build tool, manually test in browser.
3. Run the acceptance checklist in `docs/ACCEPTANCE_CHECKLIST.md`.
4. Fix every issue.
5. Stop only when every checklist item passes.

## Do not change

Do not change approved clinical content unless it is required to fix formatting or obvious display issues.

Clinical release remains HOLD.
Prototype build is allowed.
Final clinical lock is not allowed.
