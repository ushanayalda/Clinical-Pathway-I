# PACK_COVERAGE_MATRIX.md

Status: FINAL CODEX HANDOFF PACK v2. Traceability fixed. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

This file maps approved ledger rule IDs, decision IDs, rule groups, and required Pack v2 files to their destination files.

This matrix exists because Pack v1 failed by compressing the design into broad mechanics. Pack v2 must not rely on memory or group summaries only.

## Hard rule

No future ZIP should be treated as a Codex handoff unless this matrix remains complete. If a new ledger row is added, the row must be mapped here before a new ZIP is produced.

## Coverage status labels

- COVERED
- PARTIAL
- EXCLUDED
- HOLD
- DECISION-NEEDED
- NOT ALLOWED TO BUILD

## File coverage

| File | Coverage role | Status |
|---|---|---|
| `ACCEPTANCE_CHECKLIST_V2.md` | Pack v2 required file | COVERED |
| `AGENTS.md` | Root control and memory safeguard file | COVERED |
| `ANTI_DOCUMENT_VIEWER_RULES.md` | Pack v2 required file | COVERED |
| `ANTI_DRIFT_RULES.md` | Pack v2 required file | COVERED |
| `CASE_ARCHITECTURE.md` | Pack v2 required file | COVERED |
| `CASE_INPUT_CARD.md` | Pack v2 required file | COVERED |
| `CASE_JSON_SCHEMA.md` | Pack v2 required file | COVERED |
| `CASE_OUTPUT_CONTRACT.md` | Pack v2 required file | COVERED |
| `CONFIDENCE_LADDER.md` | Pack v2 required file | COVERED |
| `COPY_RULES.md` | Pack v2 required file | COVERED |
| `DATA_MODEL.md` | Pack v2 required file | COVERED |
| `DECISION_REGISTER.md` | Root control and memory safeguard file | COVERED |
| `DOMINANCE_BANK.md` | Pack v2 required file | COVERED |
| `FAILURE_AUDIT_V1.md` | Root control and memory safeguard file | COVERED |
| `FORBIDDEN_FEATURES.md` | Pack v2 required file | COVERED |
| `GENERATION_GATE.md` | Pack v2 required file | COVERED |
| `GENERATION_OPERATING_SYSTEM.md` | Pack v2 required file | COVERED |
| `HIDDEN_PERFORMANCE_GUIDE.md` | Pack v2 required file | COVERED |
| `HINTS_LANGUAGE_RULES.md` | Pack v2 required file | COVERED |
| `HOME_FLOW.md` | Pack v2 required file | COVERED |
| `ID_RESOLVER_RULES.md` | Pack v2 required file | COVERED |
| `JOURNEY_FLOW.md` | Pack v2 required file | COVERED |
| `LEARNER_MASTERY_MODEL.md` | Pack v2 required file | COVERED |
| `LEARNER_MODEL.md` | Pack v2 required file | COVERED |
| `LIBRARY_FLOW.md` | Pack v2 required file | COVERED |
| `PACK_COVERAGE_MATRIX.md` | Root control and memory safeguard file | COVERED |
| `PACK_UNPACKING_RULES.md` | Pack v2 required file | COVERED |
| `PRODUCT_IDENTITY.md` | Pack v2 required file | COVERED |
| `PROJECT_MANIFEST.md` | Root control and memory safeguard file | COVERED |
| `RELEASE_AND_HOLD_RULES.md` | Pack v2 required file | COVERED |
| `RENDERER_CONTRACT.md` | Pack v2 required file | COVERED |
| `REVIEW_FLOW.md` | Pack v2 required file | COVERED |
| `REVIEW_LAYER.md` | Pack v2 required file | COVERED |
| `REVIEW_PACKET_RULES.md` | Pack v2 required file | COVERED |
| `SCALING_RULES.md` | Pack v2 required file | COVERED |
| `SOURCE_BASIS_MAP_RULES.md` | Pack v2 required file | COVERED |
| `STATE_MODEL.md` | Pack v2 required file | COVERED |
| `STATION_CONTRACT_MATRIX.md` | Pack v2 required file | COVERED |
| `STATION_FLOW.md` | Pack v2 required file | COVERED |
| `STATION_INTERACTION.md` | Pack v2 required file | COVERED |
| `VALIDATION_RULES.md` | Pack v2 required file | COVERED |
| `VISIBLE_STATION_CARD.md` | Pack v2 required file | COVERED |
| `VISUAL_IDENTITY.md` | Pack v2 required file | COVERED |
| `VISUAL_QA_CHECKLIST.md` | Pack v2 required file | COVERED |
| `VOICE_AUDIO_RULES.md` | Pack v2 required file | COVERED |
| `WEBSITE_SCREENSHOT_REQUIREMENTS.md` | Pack v2 required file | COVERED |
| `WEBSITE_STRUCTURE.md` | Pack v2 required file | COVERED |

## Approved model coverage

| Approved model | Covered IDs | Destination file | Status |
|---|---|---|---|
| Station Model v0.1 | STN-D00 to STN-D12 | `STATION_FLOW.md`; `STATION_INTERACTION.md` | COVERED |
| Review Model v0.1 | REV-D01 to REV-D10 | `REVIEW_FLOW.md`; `REVIEW_LAYER.md` | COVERED |
| Journey Model v0.1 | JRN-D01 to JRN-D08 | `JOURNEY_FLOW.md` | COVERED |
| Library Model v0.1 | LIB-D01 to LIB-D08 | `LIBRARY_FLOW.md` | COVERED |
| Home Model v0.1 | HOME-D01 to HOME-D09 | `HOME_FLOW.md` | COVERED |
| Data Model v0.1 | DATA-D01 to DATA-D08 | `DATA_MODEL.md`; `STATE_MODEL.md`; `CASE_JSON_SCHEMA.md`; `RENDERER_CONTRACT.md` | COVERED |

## Granular rule ID coverage

| Rule ID | Rule summary | Destination file | Status |
|---|---|---|---|
| ROOT-001 | Root control, manifest, decisions, coverage, and failure audit are present. | `AGENTS.md`; `PROJECT_MANIFEST.md`; `PACK_COVERAGE_MATRIX.md`; `DECISION_REGISTER.md`; `FAILURE_AUDIT_V1.md` | COVERED |
| ROOT-002 | Root control, manifest, decisions, coverage, and failure audit are present. | `AGENTS.md`; `PROJECT_MANIFEST.md`; `PACK_COVERAGE_MATRIX.md`; `DECISION_REGISTER.md`; `FAILURE_AUDIT_V1.md` | COVERED |
| ROOT-003 | Root control, manifest, decisions, coverage, and failure audit are present. | `AGENTS.md`; `PROJECT_MANIFEST.md`; `PACK_COVERAGE_MATRIX.md`; `DECISION_REGISTER.md`; `FAILURE_AUDIT_V1.md` | COVERED |
| ROOT-004 | Root control, manifest, decisions, coverage, and failure audit are present. | `AGENTS.md`; `PROJECT_MANIFEST.md`; `PACK_COVERAGE_MATRIX.md`; `DECISION_REGISTER.md`; `FAILURE_AUDIT_V1.md` | COVERED |
| ROOT-005 | Root control, manifest, decisions, coverage, and failure audit are present. | `AGENTS.md`; `PROJECT_MANIFEST.md`; `PACK_COVERAGE_MATRIX.md`; `DECISION_REGISTER.md`; `FAILURE_AUDIT_V1.md` | COVERED |
| FAIL-001 | Current first website classified as V0 mechanical scaffold only. | `FAILURE_AUDIT_V1.md` | COVERED |
| FAIL-002 | Generic card and accordion content dump is prohibited. | `FAILURE_AUDIT_V1.md`; `ANTI_DOCUMENT_VIEWER_RULES.md` | COVERED |
| FAIL-003 | Mechanical checklist pass is not product pass. | `FAILURE_AUDIT_V1.md`; `ACCEPTANCE_CHECKLIST_V2.md` | COVERED |
| FAIL-004 | Original handoff transferred mechanics, not full simulation design. | `FAILURE_AUDIT_V1.md`; `AGENTS.md` | COVERED |
| CORE-001 | Clinical Pathway is not a document viewer. It is a self-run clinical station simulator. | `PRODUCT_IDENTITY.md`; `ANTI_DOCUMENT_VIEWER_RULES.md` | COVERED |
| CORE-002 | Learner enters a station, speaks, decides, reviews, and retries. | `PRODUCT_IDENTITY.md`; `LEARNER_MODEL.md` | COVERED |
| CORE-003 | Home, Library, Station, Review, and Journey are learner modes, not ordinary pages. | `WEBSITE_STRUCTURE.md` | COVERED |
| CORE-004 | Each screen has one clear job. | `WEBSITE_STRUCTURE.md`; `VISUAL_QA_CHECKLIST.md` | COVERED |
| CORE-005 | Source-level pass does not equal product pass. | `ACCEPTANCE_CHECKLIST_V2.md`; `VISUAL_QA_CHECKLIST.md` | COVERED |
| CORE-006 | Forbidden shapes include generic card website, document viewer, scrolling station, long report, raw accordion dump. | `ANTI_DOCUMENT_VIEWER_RULES.md` | COVERED |
| PROD-001 | Core loop: choose station, read, run aloud, reveal after asking, plan, finish, review, retry. | `PRODUCT_IDENTITY.md` | COVERED |
| LEARNER-001 | Support low working memory, sequencing, overload, no shame, recovery, and faded support. | `LEARNER_MODEL.md` | COVERED |
| LEARNER-002 | Do not use learner-facing ADHD wording. | `LEARNER_MODEL.md`; `COPY_RULES.md` | COVERED |
| LADDER-001 | Tier 1 Critical Emergency Dominance: I can keep the patient safe. | `CONFIDENCE_LADDER.md` | COVERED |
| LADDER-002 | Tier 2 High Complexity Pattern Mastery: I can handle overlap and uncertainty. | `CONFIDENCE_LADDER.md` | COVERED |
| LADDER-003 | Tier 3 Communication and Risk: I can talk safely when risk, fear, conflict, or emotion appears. | `CONFIDENCE_LADDER.md` | COVERED |
| LADDER-004 | Tier 4 Examination Performance: I can perform, observe, and present under pressure. | `CONFIDENCE_LADDER.md` | COVERED |
| DOM-001 | Bank is a confidence ladder and surprise-removal map, not a random case inventory. | `DOMINANCE_BANK.md` | COVERED |
| DOM-002 | Core bank is library, Priority Core is first shelf, generation starts with one book. | `DOMINANCE_BANK.md` | COVERED |
| SCALE-001 | Generate only when a case removes a learner failure or exam surprise. | `SCALING_RULES.md` | COVERED |
| SCALE-002 | Formula: tier + cluster + station contract + failure mode + variation surprise. | `SCALING_RULES.md`; `GENERATION_GATE.md` | COVERED |
| HOME-D01 | First-time Home primary action is Open Library. | `HOME_FLOW.md` | COVERED |
| HOME-D02 | Returning Home shows current station, status, and next useful action. | `HOME_FLOW.md` | COVERED |
| HOME-D03 | Home shows last-station preview with safe metadata only. | `HOME_FLOW.md` | COVERED |
| HOME-D04 | Home shows small Journey preview. | `HOME_FLOW.md` | COVERED |
| HOME-D05 | Primary action changes by state. | `HOME_FLOW.md` | COVERED |
| HOME-D06 | Learner-facing wording avoids AMC and ADHD. | `HOME_FLOW.md`; `COPY_RULES.md` | COVERED |
| HOME-D07 | Review last attempt disabled before Finish station. | `HOME_FLOW.md` | COVERED |
| HOME-D08 | Retry last station hidden until a station is finished. | `HOME_FLOW.md` | COVERED |
| HOME-D09 | Home can use global nav or room cards, but Station cannot. | `HOME_FLOW.md`; `STATION_FLOW.md` | COVERED |
| LIB-D01 | Library uses Phase -> Pattern -> Station. | `LIBRARY_FLOW.md` | COVERED |
| LIB-D02 | Prototype shows one active phase/pattern and implies future pathway. | `LIBRARY_FLOW.md` | COVERED |
| LIB-D03 | Station cards show safe metadata only. | `LIBRARY_FLOW.md` | COVERED |
| LIB-D04 | Confidence-before moves out of Library. | `LIBRARY_FLOW.md`; `STATE_MODEL.md` | COVERED |
| LIB-D05 | Core, Reserve, and Expansion are hidden learner-facing in v1. | `LIBRARY_FLOW.md`; `JOURNEY_FLOW.md` | COVERED |
| LIB-D06 | Professional station states only. | `LIBRARY_FLOW.md`; `JOURNEY_FLOW.md` | COVERED |
| LIB-D07 | Journey owns recommended next. | `LIBRARY_FLOW.md`; `JOURNEY_FLOW.md` | COVERED |
| LIB-D08 | No search in prototype; phase and pattern filters only. | `LIBRARY_FLOW.md` | COVERED |
| STN-D00 | Station uses controlled staged flow. | `STATION_FLOW.md` | COVERED |
| STN-D01 | Start button wording is Start station. | `STATION_FLOW.md` | COVERED |
| STN-D02 | Reading timer before start; compact timer remains in Station header. | `STATION_FLOW.md` | COVERED |
| STN-D03 | Ask/reveal uses clinical action cards and response cards. | `STATION_INTERACTION.md` | COVERED |
| STN-D04 | Reveals can open in any order except Response to your plan. | `STATION_INTERACTION.md` | COVERED |
| STN-D05 | Opened reveal categories are logged locally for reflection only. | `STATION_INTERACTION.md`; `STATE_MODEL.md` | COVERED |
| STN-D06 | Plan gate wording: I have explained my plan to the patient. | `STATION_INTERACTION.md` | COVERED |
| STN-D07 | No forced minimum reveals. | `STATION_INTERACTION.md` | COVERED |
| STN-D08 | Finish station uses confirmation screen. | `STATION_FLOW.md` | COVERED |
| STN-D09 | Leave attempt and Resume attempt before Finish. | `STATION_FLOW.md`; `STATE_MODEL.md` | COVERED |
| STN-D10 | Station-only header; no generic top nav. | `STATION_FLOW.md` | COVERED |
| STN-D11 | Small stage progress rail, no score. | `STATION_FLOW.md`; `FORBIDDEN_FEATURES.md` | COVERED |
| STN-D12 | Retry from Review or Journey, not locked Station. | `STATION_FLOW.md`; `REVIEW_FLOW.md`; `JOURNEY_FLOW.md` | COVERED |
| REV-D01 | Review uses one stage per screen. | `REVIEW_FLOW.md` | COVERED |
| REV-D02 | Review has Next and Back. | `REVIEW_FLOW.md` | COVERED |
| REV-D03 | Soft skipping allowed. | `REVIEW_FLOW.md` | COVERED |
| REV-D04 | Self-check uses Yes, Not sure, Missed buttons. | `REVIEW_FLOW.md` | COVERED |
| REV-D05 | Review label is Safety mirror. | `REVIEW_FLOW.md`; `REVIEW_LAYER.md` | COVERED |
| REV-D06 | Safe version uses Short safe version, Full spoken run, Rescue version. | `REVIEW_FLOW.md`; `REVIEW_LAYER.md` | COVERED |
| REV-D07 | Thinking traps use trap cards. | `REVIEW_FLOW.md` | COVERED |
| REV-D08 | What-if paths use choose-one cards. | `REVIEW_FLOW.md` | COVERED |
| REV-D09 | Retry actions: Retry blind, Retry with Hints, Practise weak part, Return to Journey. | `REVIEW_FLOW.md`; `HINTS_LANGUAGE_RULES.md` | COVERED |
| REV-D10 | Review completed after Retry decision stage. | `REVIEW_FLOW.md`; `STATE_MODEL.md` | COVERED |
| JRN-D01 | Journey uses phase-column pathway map. | `JOURNEY_FLOW.md` | COVERED |
| JRN-D02 | Confidence shown as text movement, not score. | `JOURNEY_FLOW.md`; `FORBIDDEN_FEATURES.md` | COVERED |
| JRN-D03 | Retry-needed marker is neutral professional tag. | `JOURNEY_FLOW.md` | COVERED |
| JRN-D04 | Reserve and Expansion hidden learner-facing for now. | `JOURNEY_FLOW.md` | COVERED |
| JRN-D05 | Journey links to filtered Library views. | `JOURNEY_FLOW.md`; `LIBRARY_FLOW.md` | COVERED |
| JRN-D06 | Next useful move algorithm defined. | `JOURNEY_FLOW.md` | COVERED |
| JRN-D07 | Reviewed means reached Retry decision stage. | `JOURNEY_FLOW.md`; `STATE_MODEL.md` | COVERED |
| JRN-D08 | No learner-facing Mastered status in v1. | `JOURNEY_FLOW.md`; `FORBIDDEN_FEATURES.md` | COVERED |
| DATA-D01 | One canonical case JSON per station. | `DATA_MODEL.md`; `CASE_JSON_SCHEMA.md` | COVERED |
| DATA-D02 | Website renders from JSON, no hard-coded case. | `DATA_MODEL.md`; `RENDERER_CONTRACT.md` | COVERED |
| DATA-D03 | Prototype uses localStorage only, no accounts. | `DATA_MODEL.md`; `STATE_MODEL.md` | COVERED |
| DATA-D04 | Simple learner attempt state. | `STATE_MODEL.md` | COVERED |
| DATA-D05 | Reveal logging for reflection only. | `STATE_MODEL.md`; `STATION_INTERACTION.md` | COVERED |
| DATA-D06 | No analytics in v1. | `DATA_MODEL.md`; `FORBIDDEN_FEATURES.md` | COVERED |
| DATA-D07 | Validation includes source and product checks. | `VALIDATION_RULES.md`; `ACCEPTANCE_CHECKLIST_V2.md` | COVERED |
| DATA-D08 | Pack v2 requires rule coverage matrix. | `PACK_COVERAGE_MATRIX.md` | COVERED |
| INT-001 | Website must not listen to learner speech. | `STATION_INTERACTION.md`; `FORBIDDEN_FEATURES.md` | COVERED |
| INT-002 | Website must not score speech. | `STATION_INTERACTION.md`; `FORBIDDEN_FEATURES.md` | COVERED |
| INT-003 | Learner speaks aloud first. | `STATION_INTERACTION.md` | COVERED |
| INT-004 | Learner clicks what they asked. | `STATION_INTERACTION.md` | COVERED |
| INT-005 | Site gives patient or examiner information. | `STATION_INTERACTION.md` | COVERED |
| INT-006 | Interaction reflects key decision points, not every sentence. | `STATION_INTERACTION.md` | COVERED |
| INT-007 | Avoid answer-spoiling action buttons. | `STATION_INTERACTION.md`; `VISUAL_QA_CHECKLIST.md` | COVERED |
| ADV-001 | Station must not be one long scrolling page. | `ANTI_DOCUMENT_VIEWER_RULES.md`; `STATION_FLOW.md` | COVERED |
| ADV-002 | Review must not be one long scrolling report. | `ANTI_DOCUMENT_VIEWER_RULES.md`; `REVIEW_FLOW.md` | COVERED |
| ADV-003 | Reveal panels must not be raw accordion dump. | `ANTI_DOCUMENT_VIEWER_RULES.md`; `STATION_INTERACTION.md` | COVERED |
| ADV-004 | Library must not be a single generic card. | `ANTI_DOCUMENT_VIEWER_RULES.md`; `LIBRARY_FLOW.md` | COVERED |
| ADV-005 | Journey must not be a status table. | `ANTI_DOCUMENT_VIEWER_RULES.md`; `JOURNEY_FLOW.md` | COVERED |
| ADV-006 | Plain card hierarchy alone is not enough. | `VISUAL_IDENTITY.md`; `VISUAL_QA_CHECKLIST.md` | COVERED |
| ADV-007 | Mechanical source pass is not product pass. | `ACCEPTANCE_CHECKLIST_V2.md` | COVERED |
| ADV-008 | Visual product checks required before approval. | `VISUAL_QA_CHECKLIST.md` | COVERED |
| VIS-FEEL-001 | Product feels clinical. | `VISUAL_IDENTITY.md` | COVERED |
| VIS-FEEL-002 | Product feels calm. | `VISUAL_IDENTITY.md` | COVERED |
| VIS-FEEL-003 | Product feels structured. | `VISUAL_IDENTITY.md` | COVERED |
| VIS-FEEL-004 | Product feels serious. | `VISUAL_IDENTITY.md` | COVERED |
| VIS-FEEL-005 | Product feels adult. | `VISUAL_IDENTITY.md` | COVERED |
| VIS-FEEL-006 | Product feels exam-like. | `VISUAL_IDENTITY.md` | COVERED |
| VIS-FEEL-007 | Product has low cognitive load. | `VISUAL_IDENTITY.md`; `LEARNER_MODEL.md` | COVERED |
| COPY-001 | Learner UI uses short lines. | `COPY_RULES.md` | COVERED |
| COPY-002 | Learner UI uses active voice. | `COPY_RULES.md` | COVERED |
| COPY-003 | Learner UI uses one idea per line. | `COPY_RULES.md` | COVERED |
| COPY-004 | Learner UI uses plain Australian clinical language. | `COPY_RULES.md` | COVERED |
| COPY-005 | Patient wording before clinical terms. | `COPY_RULES.md` | COVERED |
| COPY-006 | No learner-facing ADHD wording. | `COPY_RULES.md`; `LEARNER_MODEL.md` | COVERED |
| COPY-007 | No learner-facing AMC wording. | `COPY_RULES.md` | COVERED |
| HINT-001 | Use Hint or Hints. | `HINTS_LANGUAGE_RULES.md` | COVERED |
| HINT-002 | Use Practise again. | `HINTS_LANGUAGE_RULES.md` | COVERED |
| HINT-003 | Use Back to Start speaking. | `HINTS_LANGUAGE_RULES.md` | COVERED |
| HINT-004 | Do not use learner-facing repair. | `HINTS_LANGUAGE_RULES.md` | COVERED |
| HINT-005 | Do not use repair card. | `HINTS_LANGUAGE_RULES.md` | COVERED |
| HINT-006 | Do not use repair layer. | `HINTS_LANGUAGE_RULES.md` | COVERED |
| HINT-007 | Do not use reset. | `HINTS_LANGUAGE_RULES.md` | COVERED |
| HINT-008 | Do not use help. | `HINTS_LANGUAGE_RULES.md` | COVERED |
| SCORE-001 | No voice recognition. | `FORBIDDEN_FEATURES.md`; `VOICE_AUDIO_RULES.md` | COVERED |
| SCORE-002 | No voice scoring. | `FORBIDDEN_FEATURES.md`; `VOICE_AUDIO_RULES.md` | COVERED |
| SCORE-003 | No required typing. | `FORBIDDEN_FEATURES.md` | COVERED |
| SCORE-004 | No automatic clinical scoring. | `FORBIDDEN_FEATURES.md` | COVERED |
| GAME-001 | No badges. | `FORBIDDEN_FEATURES.md` | COVERED |
| GAME-002 | No XP. | `FORBIDDEN_FEATURES.md` | COVERED |
| GAME-003 | No streaks. | `FORBIDDEN_FEATURES.md` | COVERED |
| GAME-004 | No confetti. | `FORBIDDEN_FEATURES.md` | COVERED |
| GAME-005 | No reward animations. | `FORBIDDEN_FEATURES.md` | COVERED |
| GAME-006 | No gamification. | `FORBIDDEN_FEATURES.md` | COVERED |
| GAME-007 | No childish encouragement. | `FORBIDDEN_FEATURES.md` | COVERED |
| CASE-ARCH-001 | Separate learner-visible from hidden examiner/review material. | `CASE_ARCHITECTURE.md` | COVERED |
| CASE-ARCH-002 | Every case generates Visible Station Card first. | `CASE_ARCHITECTURE.md`; `VISIBLE_STATION_CARD.md` | COVERED |
| CASE-ARCH-003 | Every case generates Hidden Performance Guide second. | `CASE_ARCHITECTURE.md`; `HIDDEN_PERFORMANCE_GUIDE.md` | COVERED |
| CASE-ARCH-004 | Every case generates Review Layer third. | `CASE_ARCHITECTURE.md`; `REVIEW_LAYER.md` | COVERED |
| VSC-001 | Visible Station Card is first learner material. | `VISIBLE_STATION_CARD.md` | COVERED |
| VSC-005 | Visible Station Card uses Candidate Information and Tasks. | `VISIBLE_STATION_CARD.md` | COVERED |
| VSC-FORBID-001 | Visible card cannot leak diagnosis in diagnostic station. | `VISIBLE_STATION_CARD.md` | COVERED |
| VSC-FORBID-005 | Visible card cannot show model answer. | `VISIBLE_STATION_CARD.md` | COVERED |
| VSC-FORBID-006 | Visible card cannot show critical errors. | `VISIBLE_STATION_CARD.md` | COVERED |
| HPG-001 | Hidden guide includes aims of station. | `HIDDEN_PERFORMANCE_GUIDE.md` | COVERED |
| HPG-003 | Hidden guide includes examiner instructions. | `HIDDEN_PERFORMANCE_GUIDE.md` | COVERED |
| HPG-004 | Hidden guide includes role-player instructions. | `HIDDEN_PERFORMANCE_GUIDE.md` | COVERED |
| HPG-010 | Hidden guide includes critical errors. | `HIDDEN_PERFORMANCE_GUIDE.md` | COVERED |
| CRV-001 | Review layer includes Self-check. | `REVIEW_LAYER.md` | COVERED |
| CRV-002 | Review layer includes Safety mirror. | `REVIEW_LAYER.md` | COVERED |
| CRV-003 | Review layer includes What changed. | `REVIEW_LAYER.md` | COVERED |
| CRV-004 | Review layer includes Safe version. | `REVIEW_LAYER.md` | COVERED |
| CRV-005 | Review layer includes Thinking traps. | `REVIEW_LAYER.md` | COVERED |
| CRV-006 | Review layer includes What-if paths. | `REVIEW_LAYER.md` | COVERED |
| CRV-007 | Review layer includes Try again options. | `REVIEW_LAYER.md` | COVERED |
| MASTERY-001 | Learner mastery is not reading. | `LEARNER_MASTERY_MODEL.md` | COVERED |
| MASTERY-002 | Learner mastery comes from repeated performance. | `LEARNER_MASTERY_MODEL.md` | COVERED |
| MASTERY-003 | Learner should see, understand, speak, fail safely, repair internally, and repeat. | `LEARNER_MASTERY_MODEL.md` | COVERED |
| GOLD-001 | Gold Run is central. | `LEARNER_MASTERY_MODEL.md`; `CASE_OUTPUT_CONTRACT.md` | COVERED |
| GOLD-008 | No Gold Run means not a simulation case. | `LEARNER_MASTERY_MODEL.md`; `CASE_OUTPUT_CONTRACT.md` | COVERED |
| LOGIC-001 | Logic Track explains why key actions are safe. | `LEARNER_MASTERY_MODEL.md`; `CASE_OUTPUT_CONTRACT.md` | COVERED |
| LOGIC-006 | No Logic Track means not internally ADHD-safe. | `LEARNER_MASTERY_MODEL.md`; `CASE_OUTPUT_CONTRACT.md` | COVERED |
| FLEX-001 | Flexibility Track belongs inside every simulation. | `LEARNER_MASTERY_MODEL.md` | COVERED |
| FLEX-005 | Every important point asks what changed. | `LEARNER_MASTERY_MODEL.md` | COVERED |
| FLEX-006 | Every important point asks whether first idea still fits. | `LEARNER_MASTERY_MODEL.md` | COVERED |
| FLEX-007 | Every important point asks what is now unsafe to miss. | `LEARNER_MASTERY_MODEL.md` | COVERED |
| REC-001 | Recovery Pathway exists in every case. | `LEARNER_MASTERY_MODEL.md`; `REVIEW_LAYER.md` | COVERED |
| PRACTICE-001 | Learner watches or reads Gold Run. | `LEARNER_MASTERY_MODEL.md` | COVERED |
| PRACTICE-005 | Learner does timed run. | `LEARNER_MASTERY_MODEL.md`; `STATION_FLOW.md` | COVERED |
| WHATIF-001 | Optional what-if paths exist after attempt. | `LEARNER_MASTERY_MODEL.md`; `REVIEW_FLOW.md` | COVERED |
| GEN-OS-001 | Do not generate cases to cover topics. | `GENERATION_OPERATING_SYSTEM.md` | COVERED |
| GEN-OS-002 | Generate simulations to remove failure patterns. | `GENERATION_OPERATING_SYSTEM.md` | COVERED |
| ST-GRAM-001 | Consultation grammar defined. | `STATION_CONTRACT_MATRIX.md` | COVERED |
| ST-GRAM-002 | Emergency grammar defined. | `STATION_CONTRACT_MATRIX.md` | COVERED |
| ST-GRAM-003 | Physical exam grammar defined. | `STATION_CONTRACT_MATRIX.md` | COVERED |
| ST-GRAM-004 | Investigation grammar defined. | `STATION_CONTRACT_MATRIX.md` | COVERED |
| ST-GRAM-005 | MSE/cognition grammar defined. | `STATION_CONTRACT_MATRIX.md` | COVERED |
| ST-GRAM-006 | Counselling grammar defined. | `STATION_CONTRACT_MATRIX.md` | COVERED |
| ST-GRAM-007 | Procedure/consent grammar defined. | `STATION_CONTRACT_MATRIX.md` | COVERED |
| ST-GRAM-008 | Teaching grammar defined. | `STATION_CONTRACT_MATRIX.md` | COVERED |
| INPUT-001 | Case ID required before generation. | `CASE_INPUT_CARD.md` | COVERED |
| INPUT-004 | Station type/contract required before generation. | `CASE_INPUT_CARD.md` | COVERED |
| INPUT-006 | Task recipient required before generation. | `CASE_INPUT_CARD.md` | COVERED |
| INPUT-008 | Main danger/risk required before generation. | `CASE_INPUT_CARD.md` | COVERED |
| INPUT-009 | Dominant trap required before generation. | `CASE_INPUT_CARD.md` | COVERED |
| INPUT-010 | Flexibility target required before generation. | `CASE_INPUT_CARD.md` | COVERED |
| HOLD-001 | AI must classify before writing. | `GENERATION_GATE.md` | COVERED |
| HOLD-002 | Missing required input returns HOLD. | `GENERATION_GATE.md` | COVERED |
| HOLD-009 | No purpose means no case. | `GENERATION_GATE.md` | COVERED |
| HOLD-010 | No failure mode means no case. | `GENERATION_GATE.md` | COVERED |
| HOLD-011 | No variation surprise means no case. | `GENERATION_GATE.md` | COVERED |
| PERM-001 | Generation permission sentence required. | `GENERATION_GATE.md` | COVERED |
| OUT-001 | AMC-style stem required. | `CASE_OUTPUT_CONTRACT.md` | COVERED |
| OUT-002 | Reading-time plan required. | `CASE_OUTPUT_CONTRACT.md` | COVERED |
| OUT-003 | Gold Run required. | `CASE_OUTPUT_CONTRACT.md` | COVERED |
| OUT-004 | Logic Track required. | `CASE_OUTPUT_CONTRACT.md` | COVERED |
| OUT-005 | Flexibility checkpoints required. | `CASE_OUTPUT_CONTRACT.md` | COVERED |
| OUT-006 | Trap and recovery required. | `CASE_OUTPUT_CONTRACT.md` | COVERED |
| OUT-007 | Examiner scoring/feedback map required. | `CASE_OUTPUT_CONTRACT.md` | COVERED |
| OUT-008 | Practice ladder required. | `CASE_OUTPUT_CONTRACT.md` | COVERED |
| OUT-010 | Governance block hidden from first learner view. | `CASE_OUTPUT_CONTRACT.md` | COVERED |
| DRIFT-001 | Do not change station type. | `ANTI_DRIFT_RULES.md` | COVERED |
| DRIFT-002 | Do not change task recipient. | `ANTI_DRIFT_RULES.md` | COVERED |
| DRIFT-003 | Do not change setting. | `ANTI_DRIFT_RULES.md` | COVERED |
| DRIFT-004 | Do not change dominant trap. | `ANTI_DRIFT_RULES.md` | COVERED |
| DRIFT-005 | Do not mark release-ready. | `ANTI_DRIFT_RULES.md`; `RELEASE_AND_HOLD_RULES.md` | COVERED |
| RELEASE-GATE-001 | Generated output is draft for human review and not locked. | `RELEASE_AND_HOLD_RULES.md` | COVERED |
| RELEASE-GATE-009 | Human clinical review required before canonical lock. | `RELEASE_AND_HOLD_RULES.md`; `REVIEW_PACKET_RULES.md` | COVERED |
| DATA-001 | Case data remains JSON-driven. | `DATA_MODEL.md`; `CASE_JSON_SCHEMA.md` | COVERED |
| DATA-002 | Future cases load through same station engine. | `RENDERER_CONTRACT.md` | COVERED |
| IDRES-001 | P4 CP-P style IDs documented. | `ID_RESOLVER_RULES.md` | HOLD |
| IDRES-002 | Authority/Control CP-C style IDs documented. | `ID_RESOLVER_RULES.md` | HOLD |
| IDRES-003 | Full CP-C <-> CP-P resolver missing. | `ID_RESOLVER_RULES.md` | HOLD |
| SRR-001 | Source Basis Map must become claim-level before clinical release. | `SOURCE_BASIS_MAP_RULES.md` | HOLD |
| SRR-007 | Clinical review required before release. | `REVIEW_PACKET_RULES.md`; `RELEASE_AND_HOLD_RULES.md` | HOLD |
| RENDER-001 | Renderer implementation missing. | `RENDERER_CONTRACT.md` | HOLD |
| RENDER-007 | Accessibility proof missing. | `VALIDATION_RULES.md`; `RENDERER_CONTRACT.md` | HOLD |
| AUDIO-001 | Voice/audio is rehearsal support, not cosmetic. | `VOICE_AUDIO_RULES.md` | COVERED |
| AUDIO-GOV-002 | Audio generation remains HOLD unless reviewed. | `VOICE_AUDIO_RULES.md`; `RELEASE_AND_HOLD_RULES.md` | HOLD |
| VOICE-001 | Voice Pack contains patient-spoken lines only. | `VOICE_AUDIO_RULES.md` | COVERED |
| QA-CORE-001 | Build passes only if source mechanics and product experience pass. | `ACCEPTANCE_CHECKLIST_V2.md` | COVERED |
| QA-CORE-002 | Build fails if it becomes a document viewer. | `ACCEPTANCE_CHECKLIST_V2.md`; `ANTI_DOCUMENT_VIEWER_RULES.md` | COVERED |
| QA-CORE-003 | Build fails if Station is long scrolling page. | `ACCEPTANCE_CHECKLIST_V2.md`; `STATION_FLOW.md` | COVERED |
| QA-CORE-004 | Build fails if Review is long scrolling report. | `ACCEPTANCE_CHECKLIST_V2.md`; `REVIEW_FLOW.md` | COVERED |
| QA-CORE-005 | Build fails if reveal is raw accordion dump. | `ACCEPTANCE_CHECKLIST_V2.md`; `STATION_INTERACTION.md` | COVERED |
| QA-CORE-006 | Build fails if Journey is status table. | `ACCEPTANCE_CHECKLIST_V2.md`; `JOURNEY_FLOW.md` | COVERED |
| QA-CORE-007 | Build fails if there is no click choreography. | `ACCEPTANCE_CHECKLIST_V2.md`; `VISUAL_QA_CHECKLIST.md` | COVERED |
| VQA-Q-001 | Visual QA asks whether Station feels like live run. | `VISUAL_QA_CHECKLIST.md` | COVERED |
| VQA-Q-003 | Visual QA asks whether Review is staged. | `VISUAL_QA_CHECKLIST.md` | COVERED |
| VQA-Q-004 | Visual QA asks whether Journey is professional pathway. | `VISUAL_QA_CHECKLIST.md` | COVERED |
| VQA-Q-005 | Visual QA asks whether Library shows Phase -> Pattern -> Station. | `VISUAL_QA_CHECKLIST.md` | COVERED |
| QA-PROOF-001 | Source audit verifies JSON-driven loading. | `VALIDATION_RULES.md` | COVERED |
| QA-PROOF-011 | Visual audit requires screenshots or rendered inspection. | `WEBSITE_SCREENSHOT_REQUIREMENTS.md` | COVERED |
| RHF-001 | Do not flatten or overlay packs without merge manifest. | `PACK_UNPACKING_RULES.md` | COVERED |
| RHF-004 | Use ZIP as source of truth when FULL text parity fails. | `PACK_UNPACKING_RULES.md` | COVERED |
| VAL-001 | Validation must go beyond file existence. | `VALIDATION_RULES.md` | COVERED |
| VAL-010 | Visual QA separate from source validation. | `VALIDATION_RULES.md`; `VISUAL_QA_CHECKLIST.md` | COVERED |

## Known unresolved areas

These are explicitly tracked. Codex must not solve them silently.

| Item | Rule ID or file | Status |
|---|---|---|
| Final bank count reconciliation: 160/192 vs 208 mapped rows | `DOMINANCE_BANK.md` | HOLD |
| Full CP-C to CP-P implementation | `IDRES-003` | HOLD |
| Final audio contract and listen-test protocol | `AUDIO-GOV-002` | HOLD |
| Full source corpus | `SRR-001` | HOLD |
| Human clinical review packets | `SRR-007` | HOLD |
| Renderer implementation | `RENDER-001` | HOLD |
| Accessibility proof | `RENDER-007` | HOLD |
| Future account-based persistence | `DATA_MODEL.md` | HOLD |
| Analytics | `DATA-D06` | HOLD |

## Summary counts

- Required files referenced: 47
- Granular rule rows: 232
- Approved model rows: 6
- Known unresolved HOLD rows: 9

## Final rule

Codex must treat this matrix as the external memory of Pack v2. Broad group coverage is not enough. The granular IDs above are the handoff traceability layer.
