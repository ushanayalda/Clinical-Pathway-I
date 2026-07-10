# DECISION_REGISTER.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Approved models

| Model | Status |
|---|---|
| Station Model v0.1 | APPROVED |
| Review Model v0.1 | APPROVED |
| Journey Model v0.1 | APPROVED |
| Library Model v0.1 | APPROVED |
| Home Model v0.1 | APPROVED |
| Data Model v0.1 | APPROVED |

## Station Model v0.1

Approved:
- controlled staged station flow
- `Start station` wording
- reading timer plus compact station timer
- clinical action cards plus response cards
- reveal categories open in any order except Response to your plan
- opened reveals logged locally for reflection only
- plan gate wording: `I have explained my plan to the patient`
- no forced minimum reveals
- Finish station confirmation screen
- Leave attempt and Resume attempt before Finish
- station-only header, no generic top nav
- small stage progress rail, no scoring
- retry from Review or Journey, not locked Station

## Review Model v0.1

Approved:
- one stage per screen
- Next and Back allowed
- soft skipping allowed
- Self-check uses `Yes / Not sure / Missed`
- label is `Safety mirror`
- Safe version includes Short safe version, Full spoken run, Rescue version
- Thinking traps use trap cards
- What-if paths use choose-one cards
- Retry actions are Retry blind, Retry with Hints, Practise weak part, Return to Journey
- Review completed after Retry decision stage

## Journey Model v0.1

Approved:
- phase-column pathway map
- confidence as text movement, not score
- neutral retry-needed tag
- hide Reserve / Expansion from learner-facing Journey
- Journey links to filtered Library views
- next useful move algorithm
- Reviewed means reached Retry decision stage
- no learner-facing Mastered status in v1

## Library Model v0.1

Approved:
- Phase to Pattern to Station
- one active phase/pattern for prototype, but imply future pathway
- station cards show safe metadata only
- confidence-before moves out of Library
- Core / Reserve / Expansion hidden learner-facing
- professional station states
- Journey owns recommended next
- no search in prototype, phase/pattern filters only

## Home Model v0.1

Approved:
- first-time primary action is Open Library
- returning Home shows current station, status, next useful action
- show last-station preview with safe metadata only
- show small Journey preview
- primary action changes by state
- learner-facing wording avoids AMC and ADHD
- Review last attempt disabled before Finish
- Retry last station hidden until a station is finished
- Home can use global nav or room cards, but Station cannot

## Data Model v0.1

Approved:
- one canonical case JSON per station
- website renders from JSON
- no hard-coded case
- localStorage only for prototype
- simple learner attempt state
- reveal logging for reflection only
- no analytics in v1
- validation includes source and product checks
- Pack v2 includes rule coverage matrix

## Explicit HOLD items

- no Case 002
- no clinical release
- no audio generation
- no canonical lock
- no source pass without claim-level source map
- no account system
- no analytics
- no final bank-count lock
