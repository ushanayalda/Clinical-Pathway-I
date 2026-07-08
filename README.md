# Clinical Pathway

Static prototype for the Case 001 Clinical Pathway station.

## Run locally

Serve the repository root with any static file server, then open the local URL.

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/`.

## Prototype scope

- One reusable station engine.
- Case 001 loaded from `data/cases/case-001.json`.
- Home, Library, Station, Review, and Journey rooms.
- Journey state stored in `localStorage`.

Clinical release status remains HOLD.
