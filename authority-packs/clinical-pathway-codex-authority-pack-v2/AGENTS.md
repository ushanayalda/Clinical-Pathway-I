# AGENTS.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Read this first

This repository pack is the external memory for Clinical Pathway.

Codex must not rely on chat memory, implicit assumptions, or its own product ideas.

## Required read order

1. `AGENTS.md`
2. `PROJECT_MANIFEST.md`
3. `DECISION_REGISTER.md`
4. `PRODUCT_IDENTITY.md`
5. `WEBSITE_STRUCTURE.md`
6. The specific room or subsystem files for the requested task
7. `ACCEPTANCE_CHECKLIST_V2.md`
8. `VISUAL_QA_CHECKLIST.md`
9. `PACK_COVERAGE_MATRIX.md`

## Absolute rules

Do not build from memory.
Do not infer missing design.
Do not redesign the product.
Do not patch unresolved areas.
Do not treat source pass as product pass.
Do not call a scaffold complete if the simulation flow fails.
Do not change clinical meaning.
Do not generate Case 002.
Do not add scoring, typing, badges, XP, streaks, confetti, or gamification.
Do not add learner-facing AMC wording.
Do not add learner-facing ADHD wording.
Do not expose governance clutter to the learner first view.

## Clinical safety rules

Do not rewrite:
- diagnosis
- differential
- medication advice
- escalation rules
- transfer rules
- warning signs
- critical errors

If clinical content is missing, mark HOLD.
Do not fill it from general knowledge.

## Product rules

Clinical Pathway is a self-run clinical station simulator.

The product fails if it becomes:
- a document viewer
- a generic card website
- a long scrolling station page
- a long scrolling review report
- a raw accordion dump
- a status-table Journey
- a flat case-card Library

## Build permission rules

Before coding, Codex must identify:
- which pack files apply
- which approved model applies
- which rules are being implemented
- which unresolved items remain out of scope

## Acceptance rules

A build needs both:
1. source acceptance
2. visual simulation acceptance

Source pass alone is not enough.

## HOLD rules

Keep HOLD when:
- clinical review is missing
- source map is missing
- renderer proof is missing
- accessibility proof is missing
- audio review is missing
- design item is unresolved
- required case input is missing
