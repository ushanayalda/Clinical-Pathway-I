# JOURNEY_FLOW.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

Protect Journey Model v0.1.

## Journey identity

Journey is a professional pathway map.
It is not a score page.
It is not a reward shelf.
It is not an admin table.

## Map type

Use phase-column pathway map.

Show:
Phase to Pattern to Station.

## Professional tags

Allowed:
- Not started
- In progress
- Station finished
- Review opened
- Review completed
- Retry planned
- Needs retry

Avoid:
- failed
- weak
- level up
- mastered badge
- streak
- XP

## Confidence

If shown, confidence is text movement, not score.

Example:
Before: unsure
After review: clearer

No percentages.
No grades.
No stars.
No XP.
No score movement.

## Reserve and Expansion

Hide Reserve / Expansion from learner-facing Journey in v1.

## Next useful move algorithm

If station in progress:
Resume station.

If station finished and review not completed:
Open Review.

If retry planned:
Retry station.

If review completed and no retry:
Open next station in same pattern.

If pattern complete:
Open next pattern in same phase.

## Reviewed definition

Reviewed = learner reached Retry decision stage.

## Mastered status

Do not use learner-facing Mastered status in v1.
