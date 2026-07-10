# DATA_MODEL.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

Define approved Data Model v0.1.

## Approved decisions

One canonical case JSON per station.
Website renders from JSON.
No hard-coded Case 001.
Prototype uses localStorage only.
No accounts.
No login.
No analytics in v1.
No scoring.
No voice scoring.
No required typing.

## Learner state tracked

- not started
- station in progress
- station finished
- review opened
- review completed
- retry planned
- confidence before
- confidence after
- opened reveal categories

## Rule

Data should serve the simulation.
Data must not drive the product into a schema-first document viewer.
