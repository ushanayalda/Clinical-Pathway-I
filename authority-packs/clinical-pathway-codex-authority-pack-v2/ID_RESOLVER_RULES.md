# ID_RESOLVER_RULES.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

Track CP-C and CP-P ID mismatch.

## Known mismatch

P4 uses CP-P1-C001 style IDs.
Authority / Control use CP-C001 style global IDs.

A resolver is required before multi-case scaling.

## Prototype rule

Case 001 may use simple `case-001` website ID for prototype.

Pack v2 must not pretend the ID bridge is solved.

## Required future files

- derived/id-mapping.csv
- scripts/resolve_case_id.py
- tests/test_id_resolver.py

## Resolver requirements

Resolver must be:
- explicit
- table-driven
- versioned
- validated
- round-trippable

It must emit:
- global ID
- engine ID
- phase
- pattern
- case number
