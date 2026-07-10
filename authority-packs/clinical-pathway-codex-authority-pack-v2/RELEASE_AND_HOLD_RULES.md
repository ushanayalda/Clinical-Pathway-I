# RELEASE_AND_HOLD_RULES.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

Define what can and cannot be released.

## Default status

Generated case output is:

DRAFT FOR HUMAN REVIEW - NOT LOCKED

## HOLD statuses

Clinical status remains HOLD.
Source status remains HOLD unless evidence map is complete.
Renderer status remains HOLD until renderer proof.
Accessibility status remains HOLD until accessibility review.
Audio status remains HOLD until audio review and listen test.
Website release does not equal clinical release.

## Forbidden status changes

Custom GPT / Codex must not mark:
- release-ready
- clinical_status pass
- source_status pass
- audio release
- website release as clinical release
- canonical lock without human review

## Canonical release requires

- human clinical review
- claim-level source basis map
- renderer proof
- accessibility review
- release ledger update
- repository commit
