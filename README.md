# Clinical Pathway

Static Case 001 prototype for Clinical Pathway.

This build follows Authority Pack v2 TRACEABILITY_FIXED plus the Candidate Purpose Alignment Addendum.

## Run Locally

Serve the repository root with a static server:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Open:

`http://127.0.0.1:4173/`

## Scope

- One reusable static station engine.
- Case 001 loads from `data/cases/case-001.json`.
- Home, Library, Station, Review, and Journey rooms.
- Library shows Phase -> Pattern -> Station and a practice purpose selector.
- `Run blind` is enabled from approved canonical content.
- `Learn the road` and `Practise with Hints` remain HOLD because required mastery content is missing from the canonical case file.
- Journey uses localStorage practice evidence only.
- No accounts, login, analytics, voice recognition, voice scoring, required typing, automatic clinical scoring, badges, XP, streaks, rewards, or gamification.

Clinical release remains HOLD.
