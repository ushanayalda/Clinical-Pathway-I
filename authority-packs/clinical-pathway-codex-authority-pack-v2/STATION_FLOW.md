# STATION_FLOW.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

Protect Station Model v0.1.

## Station identity

Station is a controlled attempt.
Station is not a page.

## Approved flow

1. Reading screen
2. Start station
3. Patient opening
4. Ask/reveal screen
5. Examiner findings area
6. Plan discussion gate
7. Patient response to plan
8. Finish station confirmation
9. Locked attempt screen
10. Review opens

## Header rule

During live Station:
No Home / Library / Station / Review / Journey top nav.

Use station-only header:
- Clinical Pathway
- Station 001
- Attempt in progress
- Leave attempt

## Timer rule

Reading timer visible before start.
Compact station timer remains in Station header.

## Finish rule

Finish station opens confirmation:

`Finish this attempt?`
`After this, the station will lock and Review will open.`

Buttons:
- Finish and open Review
- Return to station

## Leave / resume rule

Learner can leave before Finish.
Attempt remains In progress.
Review stays locked.

Labels:
- Leave attempt
- Resume attempt

## Lock rule

After Finish:
- attempt locks
- Review opens
- retry offered from Review or Journey
- no editing the finished attempt

## Progress rail

Allowed:
Read / Start / Ask / Findings / Plan / Finish / Review

Forbidden:
- score
- percentage
- pass/fail during attempt
