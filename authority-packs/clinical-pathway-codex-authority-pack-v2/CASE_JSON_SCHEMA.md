# CASE_JSON_SCHEMA.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

Define the case JSON contract for website rendering.

## Required top-level sections

- case_identity
- visible_station_card
- station_flow
- interaction_panels
- plan_gate
- hidden_performance_guide
- review_layer
- journey_metadata
- audio_manifest_reference
- governance_status

## Visible station card fields

Must include:
- condition number
- learner-safe title
- clinical setting
- patient context
- given information
- itemised tasks

Must not include:
- diagnosis leak for diagnostic stations
- trap
- critical error
- safe version
- model answer

## Station flow fields

Must support:
- reading screen
- start station
- patient opening
- ask/reveal
- examiner findings
- plan gate
- response to plan
- finish confirmation
- lock state

## Review layer fields

Must support:
- staged Review
- Self-check
- Safety mirror
- What changed
- Safe version
- Thinking traps
- What-if paths
- Retry decision

## Hard rendering rules

Review layer must not render before Finish station.
Response to plan must remain gated.
Hidden performance guide must not appear before attempt.
