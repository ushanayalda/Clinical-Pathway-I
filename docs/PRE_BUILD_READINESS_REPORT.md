# Pre-Build Readiness Report

Date: 2026-07-10

## Authority

Authority Pack v2 path:

`authority-packs/clinical-pathway-codex-authority-pack-v2/`

Addendum path:

`authority-packs/clinical-pathway-codex-authority-pack-v2/CANDIDATE_PURPOSE_ALIGNMENT_ADDENDUM.md`

Installed authority files: 48

Pack status: readable

## Approved Learner Journey

Learn the road -> Practise with Hints -> Run blind -> Review -> Practise weak part or retry -> Journey

## Current Website Mismatch Summary

The current root website does not yet satisfy the addendum because:

- it does not provide a station purpose selector
- it does not separate Learn, Guided, and Blind learner purposes
- it does not readiness-gate Learn and Guided modes
- Review begins at Self-check rather than learner recall
- Review does not include the addendum's Recovery pathway stage
- Journey tracks page status more than practice evidence
- the previously validated build is in `isolated-rebuild`, not the repository root

## Case 001 Mastery-Content Field Audit

Canonical file:

`data/cases/case-001.json`

Present:

- visible station card
- patient opening
- patient responses
- examiner findings
- Review sections
- Short safe version
- Rescue version
- Thinking traps
- What-if paths

Missing:

- `reading_time_plan`
- `gold_run`
- `logic_track`
- `road_map`
- `flexibility_checkpoints`
- `hints`
- `recovery_pathways`
- `practice_segments`
- `review_recall_prompts`
- `practice_modes`

## Practice Mode Decision

Enabled:

- Run blind

HOLD:

- Learn the road
- Practise with Hints
- full weak-part practice
- audio

## Proposed Files To Change

- `index.html`
- `styles.css`
- `app.js`
- `README.md`
- `docs/CASE_001_MASTERY_CONTENT_GAP_REPORT.md`
- `docs/PRE_BUILD_READINESS_REPORT.md`
- `audits/`
- `output/pdf/`

## Proposed Reusable Components

- room renderer
- pathway library renderer
- purpose selector
- station stage renderer
- clinical action card renderer
- gated plan response renderer
- staged Review renderer
- Journey pathway map renderer
- source and visual QA scripts

## Clinical Safety Confirmation

No missing clinical or educational mastery content will be invented.

Clinical release remains HOLD.
