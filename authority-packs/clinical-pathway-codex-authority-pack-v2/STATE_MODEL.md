# STATE_MODEL.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

Define local learner state for prototype.

## State fields

- attempt_status
- review_status
- station_locked
- current_stage
- opened_reveal_categories
- plan_explained
- confidence_before
- confidence_after
- retry_planned
- last_station

## Attempt status values

- not_started
- in_progress
- station_finished

## Review status values

- not_opened
- review_opened
- review_in_progress
- review_completed
- retry_planned

## Rules

Finish station locks the attempt.
Review opens only after Finish station.
Retry creates a new attempt state.
Opened reveal categories are used for reflection only.
No automatic scoring.
No pass/fail mark.
No voice score.
No typing score.

## Prototype persistence

Use localStorage only.

No accounts.
No login.
No external analytics in v1.
