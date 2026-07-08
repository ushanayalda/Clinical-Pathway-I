# Acceptance Checklist

The prototype passes only when every item below is true.

## Core pages

- [ ] Home loads.
- [ ] Library loads.
- [ ] Station loads.
- [ ] Review exists but is locked before Finish station.
- [ ] Journey loads.

## Case loading

- [ ] Station 001 loads from `data/cases/case-001.json`.
- [ ] Case 001 is not hard-coded directly into the UI.
- [ ] The UI can load future case JSON files with the same structure.

## Station rules

- [ ] Station shows Candidate Information and Tasks.
- [ ] Station shows the 2-minute reading timer.
- [ ] Station shows David’s opening line.
- [ ] Station shows broad reveal panels.
- [ ] Station shows Finish station.
- [ ] Station does not show Review before Finish station.
- [ ] Station does not show safe version before Finish station.
- [ ] Station does not show thinking traps before Finish station.
- [ ] Station does not show what-if paths before Finish station.
- [ ] Station does not show result mirror before Finish station.
- [ ] Station does not show diagnosis before Finish station.

## Special Case 001 rule

- [ ] “Response to your plan” is not visible during early history.
- [ ] “Response to your plan” unlocks only after the learner clicks “I have discussed my plan.”

## Finish station

- [ ] Finish station sets attempt status to finished.
- [ ] Finish station locks the station attempt.
- [ ] Finish station unlocks Review.
- [ ] Finish station navigates to Review.

## Review

- [ ] Review shows Self-check.
- [ ] Review shows Result mirror.
- [ ] Review shows What changed.
- [ ] Review shows Safe version.
- [ ] Review shows Thinking traps.
- [ ] Review shows What-if paths.
- [ ] Review shows Try again.
- [ ] Result mirror uses “Likely safe”, “Borderline”, and “Likely unsafe”.
- [ ] Review does not claim to be an automatic examiner.

## Journey

- [ ] Journey records last station.
- [ ] Journey records attempt status.
- [ ] Journey records review status.
- [ ] Journey can show retry needed.
- [ ] Journey can show confidence before and after.
- [ ] Journey uses simple professional labels.

## Prohibited features

- [ ] Learner-facing UI does not mention AMC.
- [ ] No voice recognition.
- [ ] No voice scoring.
- [ ] No required typing.
- [ ] No automatic clinical scoring.
- [ ] No badges.
- [ ] No XP.
- [ ] No streaks.
- [ ] No confetti.
- [ ] No reward animations.
- [ ] No gamification.
- [ ] No user accounts.

## Responsiveness

- [ ] Works on desktop.
- [ ] Works on phone.
- [ ] Text remains readable on small screens.
- [ ] Buttons are easy to tap on phone.

## Final build check

- [ ] Run build or test command if available.
- [ ] If no build tool exists, test manually in browser.
- [ ] Fix all issues.
- [ ] Stop only when all checklist items pass.
