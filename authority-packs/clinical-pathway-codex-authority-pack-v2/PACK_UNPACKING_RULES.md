# PACK_UNPACKING_RULES.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

Prevent Codex unpacking and overlay errors.

## Hard rules

Do not flatten package roots.
Do not overlay unrelated packs.
Do not reconstruct from incomplete FULL text if ZIP parity is available.
Do not ignore SHA filename mismatch.
Do not overwrite authority files without explicit merge manifest.
Use ZIP as source of truth when FULL mirror is incomplete.

## Safe unpacking sequence

1. Extract into named package folder.
2. Validate archive integrity.
3. Validate manifest.
4. Validate file count.
5. Validate coverage matrix.
6. Check for root-stripped path collisions.
7. Only then proceed.

## Known traps

- P4 FULL mirror incompleteness
- SHA filename mismatch after upload rename
- Control vs Authority path conflicts
- CP-C vs CP-P ID mismatch
- shallow validators
- authority linter false positives

## Rule

If package composition is unclear, stop and ask.
Do not merge by guesswork.
