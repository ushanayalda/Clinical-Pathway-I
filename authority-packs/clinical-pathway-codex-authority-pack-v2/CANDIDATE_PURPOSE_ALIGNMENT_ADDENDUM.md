# Clinical Pathway Candidate Purpose Alignment Addendum v0.1

**Status:** PROPOSED FOR APPROVAL  
**Authority:** Companion addendum to `clinical_pathway_codex_authority_pack_v2_FINAL_TRACEABILITY_FIXED.zip`  
**Repository changes:** None  
**Codex execution:** Blocked until this addendum is approved and the Case 001 mastery-content readiness gate is resolved  
**Clinical release:** HOLD

---

## 1. Why this addendum exists

Authority Pack v2 prevents the website from becoming a document viewer. It correctly defines Home, Library, Station, Review, Journey, JSON-driven case data, staged Station flow, staged Review, professional Journey, no automatic scoring, no required typing, and no gamification.

That is necessary, but it is not sufficient.

The learner-facing product must also execute the original educational purpose:

> Help a doctor become calm, safe, flexible, and able to reason and speak through a clinical station under pressure.

A polished Station interface can still fail that purpose if it does not explicitly provide:

- a complete safe spoken model
- reasoning attached to the spoken performance
- flexible updating when new information appears
- guided practice with fading support
- a blind exam-style attempt
- recovery after starting in the wrong direction
- targeted repetition of the weak segment
- a later reattempt

This addendum makes those mastery functions mandatory rather than optional Review content.

---

## 2. Authority and precedence

When this addendum is approved:

1. It supplements Authority Pack v2.
2. It does not change approved clinical facts.
3. It does not permit Codex to invent missing case content.
4. It adds a learner-purpose layer above the five-room website structure.
5. Where a generic room-completion rule conflicts with the mastery purpose, this addendum controls.
6. Existing HOLD and human-review rules remain active.
7. Learner-facing UI must not mention AMC or ADHD.

---

## 3. Candidate-centred success test

The website succeeds only when the learner can honestly say:

- I can start without freezing.
- I know the dangerous thing I cannot miss.
- I understand why the safer path is safer.
- I can change direction when new information appears.
- I can explain the plan calmly.
- I can recover after starting in the wrong direction.
- I can complete the station without reading the model.
- I can identify the part I need to practise again.
- I can repeat the station later.

Page existence, JSON loading, responsive CSS, and Review locking do not prove this.

---

## 4. Three learner practice modes

Each station must support three clearly separated learner purposes.

### Mode A: Learn the road

**Learner-facing label:** `Learn the road`

**Purpose:**  
Show the complete safe clinical performance and make its reasoning understandable.

**The learner sees:**

- station task
- reading-time plan
- complete safe spoken run
- patient and doctor turns
- examiner turns where relevant
- `Why this works`
- `Why not the other path`
- `What changed?`
- `What is unsafe to miss?`
- safe change-of-direction sentence
- short road map
- optional audio when reviewed and available
- full transcript at all times

**The learner can:**

- pause
- replay
- move backwards
- open or close reasoning
- repeat one segment
- continue to guided practice

**The learner does not receive:**

- scores
- pass/fail judgement
- pressure to answer before learning
- shame language
- governance or HOLD data

**Timer rule:**  
No strict performance timer. Reading plan and run timing may be displayed, but playback and learning can pause.

**Completion state:**  
`Safe run viewed`

**Internal content fields required:**

- `reading_time_plan`
- `gold_run`
- `logic_track`
- `road_map`
- `flexibility_checkpoints`
- `recovery_pathways`
- `practice_segments`

**Learner-facing label conversions:**

| Internal term | Learner-facing label |
|---|---|
| Gold Run | See the safe run |
| Logic Track | Why this works |
| Flexibility checkpoint | What changed? |
| Recovery pathway | Change direction safely |
| Practice Ladder | Practise step by step |

---

### Mode B: Practise with Hints

**Learner-facing label:** `Practise with Hints`

**Purpose:**  
Let the learner perform while support is available, then reduce support.

**The learner sees:**

- station task
- patient opening
- clinical action cards
- patient response cards
- examiner findings cards
- optional `Hints`
- optional road-map cue
- flexibility prompts at approved turning points
- plan gate
- finish action
- staged Review after finish

**Hint rules:**

- Hints are optional.
- Hints do not reveal the final answer immediately.
- Hints should first protect sequence and safety.
- Hints should ask or cue, not simply provide the management answer.
- Hints may become more specific only after the learner requests deeper support.
- Use `Hints`, never learner-facing `repair`, `reset`, or `help`.

**Hint depth example:**

1. `What could be unsafe to miss?`
2. `Has the story changed from the patient’s first label?`
3. `Check the features that make heart-related pain possible.`
4. Only when deeper support is deliberately opened: show the relevant safe action.

**Flexibility prompts may appear after new information:**

- What changed?
- Does your first idea still fit?
- What is now unsafe to miss?
- Continue, change direction, or escalate?

**Timer rule:**  
Optional. The learner may choose:

- no timer
- visible timer without enforcement
- full station timer

**Completion state:**  
`Guided practice completed`

**Support-fading rule:**

A later guided attempt should allow fewer Hints than the first guided attempt, but the learner controls whether Hints remain available.

---

### Mode C: Run blind

**Learner-facing label:** `Run blind`

**Purpose:**  
Rehearse the exam experience without teaching support.

**The learner sees only:**

- reading screen
- station card and tasks
- two-minute reading timer
- Start station
- eight-minute performance timer
- patient opening
- neutral clinical action cards
- patient responses after relevant asks
- examiner findings after relevant requests
- plan gate
- patient response to plan
- Finish station
- finish confirmation
- locked attempt screen
- Review after finish

**The learner must not see during the attempt:**

- Hints
- safe run
- Logic Track
- road map
- flexibility prompts
- thinking traps
- what-if paths
- safe version
- Safety mirror
- critical errors
- correct management buttons
- score
- automatic pass/fail

**Timer rule:**  
Two-minute reading timer plus eight-minute performance timer.

**Navigation rule:**  
No generic top navigation during the live run.

**Completion state:**  
`Blind run completed`

---

## 5. Library integration

Library remains:

`Phase → Pattern → Station`

After the learner selects a station, show a separate purpose-selection screen:

### How do you want to practise this station?

1. **Learn the road**  
   See the safe run and understand why it works.

2. **Practise with Hints**  
   Speak through the station with support available.

3. **Run blind**  
   Try the station without seeing the teaching.

The purpose selector must not reveal:

- diagnosis
- dominant trap
- critical errors
- safe management
- patient response to the plan
- Review content

The selected practice mode must be stored with the attempt state.

---

## 6. Home integration

Home must show one dominant action based on learner state.

| Learner state | Primary action |
|---|---|
| No station selected | Open Library |
| Learn mode started | Continue learning the road |
| Guided practice underway | Resume guided practice |
| Blind attempt underway | Resume attempt |
| Attempt finished, Review incomplete | Continue Review |
| Weak part selected | Practise weak part |
| Retry planned | Retry station |
| Review completed, no retry | Open Journey |

Home may show safe station metadata only.

---

## 7. Shared Station interaction contract

Across Guided and Blind modes:

1. Learner speaks aloud first.
2. Learner chooses the clinical category that matches what was asked.
3. The system reveals a patient or examiner response.
4. Patient information and examiner information must be visually distinct.
5. No raw accordion dump.
6. No obvious management-answer buttons.
7. Reveals may be opened in any order, except gated content.
8. `Response to your plan` remains hidden until:
   `I have explained my plan to the patient`
9. Opened reveal categories may be logged for reflection only.
10. Opened categories must not create an automatic score.

Patient response format:

```text
David says:
"..."
```

Examiner response format:

```text
Examiner gives:
"..."
```

---

## 8. Review flow, candidate-centred order

Review must begin with the learner’s memory of the attempt before showing the model performance.

### Stage 1: Recall your attempt

Use low-burden buttons, not required typing.

Prompts may include:

- I recognised the danger early.
- I was unsure when to escalate.
- I explained the risk clearly.
- I lost the sequence.
- I changed direction when the story changed.
- I stayed with my first idea too long.

### Stage 2: Self-check

Use:

- Yes
- Not sure
- Missed

### Stage 3: Safety mirror

Use:

- Likely safe
- Borderline
- Likely unsafe

This is a guided mirror, not an automatic examiner result.

### Stage 4: What changed

Show the clinical turning points in order.

### Stage 5: See the safe run

Show:

- short safe version
- complete safe spoken run, when approved content exists
- rescue version

### Stage 6: Why this works

Attach reasoning to the key spoken turns.

### Stage 7: Thinking traps

Use trap cards.

### Stage 8: Change direction safely

Show the recovery sentence or recovery segment.

### Stage 9: What-if paths

Use choose-one cards.

### Stage 10: Choose the next practice

Actions:

- Retry blind
- Retry with Hints
- Practise weak part
- Return to Journey

Review becomes complete when the learner reaches this stage.

---

## 9. Reasoning contract

Each important decision point should have a structured reasoning object.

Required internal fields:

```text
decision_id
new_information
initial_hypothesis
what_changed
supports_current_path
weakens_current_path
dangerous_alternative
why_not_the_benign_path_first
action_threshold
consequence_of_delay
what_would_change_the_plan_again
candidate_phrase
```

The learner-facing reasoning should answer:

- Why?
- Why now?
- Why not the other diagnosis?
- What if I am wrong?
- What changes next?
- What happens if I choose the wrong path?

In Learn mode, this is visible.

In Guided mode, it is available through Hints or turning-point prompts.

In Blind mode, it stays hidden until Review.

---

## 10. Flexibility contract

Every case should contain approved flexibility moments appropriate to the station grammar.

For consultation cases, the default internal checkpoints are:

1. after the stem or first patient label
2. after the key clinical clue
3. during explanation or patient pushback

Each checkpoint asks:

- What changed?
- Does the first idea still fit?
- What is unsafe to miss?
- Continue, switch, or escalate?

The website must not reward diagnostic rigidity.

Changing direction after new evidence is a safe clinical behaviour, not failure.

---

## 11. Calmness contract

Calmness is built through predictable control, not decoration.

Required interface behaviours:

- one primary action per screen
- stable button placement
- consistent stage transitions
- short text blocks
- no visual noise
- no surprise navigation
- visible location within the current practice mode
- clear Leave and Resume behaviour
- no shame language
- no reward effects
- no forced speed outside Blind mode

Each case should support:

- a clear opening phrase
- a clear bridge phrase
- a clear safety-boundary phrase
- a clear change-of-direction phrase
- a clear closing or handover phrase

---

## 12. Confidence contract

Confidence should be based on completed practice evidence, not only a 1 to 5 rating.

Recommended learner-facing states:

- Not clear yet
- Clearer after seeing the safe run
- Can do it with Hints
- Ready to try blind
- Completed a blind run
- Needs another blind run
- Practising one weak part
- Retry planned

Optional subjective confidence may remain, but it must not be the main progress measure.

---

## 13. Journey mastery states

Journey must support these states:

- Not started
- Safe run viewed
- Guided practice started
- Guided practice completed
- Blind run started
- Blind run completed
- Review opened
- Review completed
- Weak part selected
- Retry planned

Journey must show the next useful action based on these states.

Suggested next-action order:

1. unfinished Blind attempt
2. unfinished Guided practice
3. completed attempt with incomplete Review
4. selected weak-part practice
5. planned retry
6. next mode for the same station
7. next station in the same pattern
8. next pattern in the phase

No scores, badges, XP, streaks, or learner-facing Mastered label.

---

## 14. Cross-station-type execution

The three practice modes are universal.

The station body must change according to station grammar.

### Emergency consultation

Gold performance is a doctor-patient conversation with early safe action.

### Cognitive assessment and examiner presentation

Gold performance includes:

- professional opening
- consent and privacy
- cognitive tasks
- interpretation
- findings presentation to examiner

### Physical examination

Gold performance includes:

- introduction
- consent
- privacy, exposure, chaperone where relevant
- pain and comfort check
- hand hygiene
- examination sequence
- findings
- interpretation
- presentation

### Investigation interpretation

Gold performance includes:

- identify the test
- identify key abnormality
- connect to patient context
- rank danger
- decide action
- explain meaning

Codex must not force every station into a patient-consultation interface.

---

## 15. Case 001 mastery-content readiness gate

Before rebuilding the website, Codex must audit `data/cases/case-001.json` for these fields:

```text
reading_time_plan
gold_run
logic_track
road_map
flexibility_checkpoints
hints
recovery_pathways
practice_segments
review_recall_prompts
practice_modes
```

### No-invention rule

If any clinical mastery content is missing:

1. Do not invent it.
2. Do not silently derive it from the safe-version paragraph.
3. Do not claim Learn mode is complete.
4. Produce a `CASE_001_MASTERY_CONTENT_GAP_REPORT.md`.
5. State which modes can be truthfully implemented.
6. Stop before clinical-content fabrication.

Codex may build reusable interface components only when missing content is clearly marked as unavailable internally and not presented as complete to the learner.

The last audited Case 001 data contained a short safe version and a rescue version, but did not establish a complete Gold Run, Logic Track, Road Map, Flexibility Track, Hints set, or weak-segment practice contract. Therefore a readiness audit is mandatory.

---

## 16. Additional visual QA gates

The rebuild fails if:

- the learner cannot distinguish Learn, Guided, and Blind purposes
- Learn mode is only another long document
- Guided mode gives away the final action immediately
- Blind mode displays teaching prompts
- Review shows the safe answer before the learner reflects
- Journey tracks only page status rather than practice evidence
- Gold Run and Logic Track are buried or absent
- all station types are forced into consultation grammar
- unavailable clinical content is invented

Required screenshot proof:

- Station purpose selector
- Learn the road screen
- Safe run segment with `Why this works`
- Guided practice with Hints closed
- Guided practice with Hints open
- Blind reading screen
- Blind live attempt
- Review recall stage before model answer
- Safe run Review stage
- Weak-part selection
- Journey mastery states
- phone views for all three practice modes

---

## 17. Codex required pre-build report

Before implementation, Codex must report:

1. Authority Pack v2 path.
2. This addendum path.
3. Current website mismatch summary.
4. Case 001 mastery-content field audit.
5. Which practice modes are content-ready.
6. Which practice modes are blocked by missing content.
7. Confirmation that no clinical content will be invented.
8. Proposed files to change.
9. Proposed reusable components.
10. Confirmation that clinical release remains HOLD.

Implementation must not begin until the readiness report is complete.

---

## 18. Required final report

Codex final response must include:

1. branch name
2. authority pack path
3. addendum path
4. files changed
5. Case 001 content-readiness result
6. modes implemented
7. modes held
8. source acceptance result
9. visual QA result
10. screenshot proof paths
11. unresolved HOLD items
12. confirmation that no clinical meaning was changed
13. confirmation that clinical release remains HOLD

---

## 19. Candidate-purpose memory anchor

```text
Learn the road.
Practise with Hints.
Run blind.
Review what changed.
Practise the weak part.
Try again.
```
