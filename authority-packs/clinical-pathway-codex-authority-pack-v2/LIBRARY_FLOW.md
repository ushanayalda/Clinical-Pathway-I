# LIBRARY_FLOW.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

Protect Library Model v0.1.

## Library identity

Library chooses the road.

It uses:
Phase to Pattern to Station.

## Prototype display

Show one active phase and pattern:

Emergency stations
- Chest pain
  - Station 001: Chest discomfort after lunch

Imply future pathway without displaying 160 empty cards.

## Station card safe metadata

Station card may show:
- station number
- learner-safe title
- phase
- pattern
- station type
- status
- Start / Resume / Review action

Station card must not show:
- diagnosis leak
- dominant trap
- critical errors
- safe version
- answer
- review content

## Approved v1 rules

Confidence-before is not in Library.
Core / Reserve / Expansion hidden learner-facing.
Journey owns recommended next.
No search in prototype.
Use phase / pattern filters only.

## Learner-facing station states

- Not started
- In progress
- Station finished
- Review opened
- Review completed
- Retry planned

Do not use:
- mastered
- failed
- level
- score
- XP
- streak
