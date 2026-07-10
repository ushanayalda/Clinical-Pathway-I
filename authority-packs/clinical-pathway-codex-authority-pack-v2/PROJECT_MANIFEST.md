# PROJECT_MANIFEST.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

This file lists the 47 approved Pack v2 files and what each protects.

## Root control files

| File | Purpose |
|---|---|
| `AGENTS.md` | Codex operating rules. Read first. Blocks guessing, redesign, shallow acceptance, and repo drift. |
| `PROJECT_MANIFEST.md` | Lists every Pack v2 file and purpose. |
| `PACK_COVERAGE_MATRIX.md` | Maps rule groups and approved models to files. Prevents silent rule loss. |
| `DECISION_REGISTER.md` | Records approved models and unresolved items. |
| `FAILURE_AUDIT_V1.md` | Explains why Pack v1 and the first site failed. |

## Product foundation files

| File | Purpose |
|---|---|
| `PRODUCT_IDENTITY.md` | Defines Clinical Pathway as a simulation product, not a document viewer. |
| `LEARNER_MODEL.md` | Defines cognitive-load and learner support rules without learner-facing ADHD wording. |
| `CONFIDENCE_LADDER.md` | Defines the four-tier progression. |
| `DOMINANCE_BANK.md` | Defines case-bank logic, coverage, surprise removal, and priority logic. |
| `SCALING_RULES.md` | Defines safe scaling rules. |

## Website structure files

| File | Purpose |
|---|---|
| `WEBSITE_STRUCTURE.md` | Defines the five rooms and their jobs. |
| `HOME_FLOW.md` | Protects approved Home Model v0.1. |
| `LIBRARY_FLOW.md` | Protects approved Library Model v0.1. |
| `STATION_FLOW.md` | Protects approved Station Model v0.1. |
| `STATION_INTERACTION.md` | Defines ask/reveal, action cards, response cards, plan gate, and lock behaviour. |
| `REVIEW_FLOW.md` | Protects approved Review Model v0.1. |
| `JOURNEY_FLOW.md` | Protects approved Journey Model v0.1. |
| `VISUAL_IDENTITY.md` | Defines product feel. |
| `ANTI_DOCUMENT_VIEWER_RULES.md` | Blocks the first-site failure pattern. |

## Copy and forbidden features

| File | Purpose |
|---|---|
| `COPY_RULES.md` | Short lines, active voice, plain language, no AMC or ADHD learner-facing. |
| `FORBIDDEN_FEATURES.md` | Blocks scoring, typing, gamification, and fake examiner behaviour. |
| `HINTS_LANGUAGE_RULES.md` | Preserves approved Hints language. |

## Case architecture files

| File | Purpose |
|---|---|
| `CASE_ARCHITECTURE.md` | Defines visible card, hidden guide, review layer. |
| `VISIBLE_STATION_CARD.md` | Defines station card rules and no answer leak. |
| `HIDDEN_PERFORMANCE_GUIDE.md` | Defines examiner and role-player layer. |
| `REVIEW_LAYER.md` | Defines learner review content. |
| `LEARNER_MASTERY_MODEL.md` | Defines Gold Run, Logic Track, Flexibility Track, Recovery, Practice Ladder. |
| `VOICE_AUDIO_RULES.md` | Defines audio as rehearsal, not scoring, and keeps audio HOLD. |

## Generator and governance files

| File | Purpose |
|---|---|
| `GENERATION_OPERATING_SYSTEM.md` | Defines controlled generation flow. |
| `STATION_CONTRACT_MATRIX.md` | Defines station types by purpose, task, and failure. |
| `CASE_INPUT_CARD.md` | Defines inputs required before generation. |
| `CASE_OUTPUT_CONTRACT.md` | Defines required outputs. |
| `GENERATION_GATE.md` | Defines HOLD permission rule. |
| `ANTI_DRIFT_RULES.md` | Blocks case, clinical, station, and product drift. |
| `RELEASE_AND_HOLD_RULES.md` | Keeps clinical release blocked until evidence and review pass. |

## Data and schema files

| File | Purpose |
|---|---|
| `DATA_MODEL.md` | Approved Data Model v0.1. |
| `CASE_JSON_SCHEMA.md` | Case JSON contract for website rendering. |
| `STATE_MODEL.md` | Local attempt/review/retry state. |
| `RENDERER_CONTRACT.md` | Requires JSON-driven rendering and product checks. |
| `ID_RESOLVER_RULES.md` | Tracks CP-C and CP-P mismatch. |
| `SOURCE_BASIS_MAP_RULES.md` | Defines evidence mapping requirements. |
| `REVIEW_PACKET_RULES.md` | Defines human review packet requirements. |

## QA files

| File | Purpose |
|---|---|
| `ACCEPTANCE_CHECKLIST_V2.md` | Source plus product acceptance checklist. |
| `VISUAL_QA_CHECKLIST.md` | Rendered visual simulation audit. |
| `WEBSITE_SCREENSHOT_REQUIREMENTS.md` | Required visual proof. |
| `VALIDATION_RULES.md` | Semantic validation rules. |
| `PACK_UNPACKING_RULES.md` | Prevents pack flattening and overlay errors. |
