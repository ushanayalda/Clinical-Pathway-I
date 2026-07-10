# VALIDATION_RULES.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

Define validation beyond file existence.

## Required validation categories

- manifest validation
- case JSON validation
- visible-card leak validation
- station-flow validation
- review-stage validation
- journey-map validation
- forbidden-feature scan
- copy-rule scan
- audio-HOLD validation
- release-HOLD validation
- visual QA checklist completion

## Known warning

Existing validators may be shallow.

Semantic validation is required.

## Semantic checks

Check that:
- Station is not a scrolling document
- Review is not a long report
- Journey is not a status table
- Library is not a single generic card
- hidden guide does not appear before Finish
- clinical meaning is not changed
- HOLD statuses remain HOLD where required

## Release validation

Release-ready must remain blocked unless all gates pass.
