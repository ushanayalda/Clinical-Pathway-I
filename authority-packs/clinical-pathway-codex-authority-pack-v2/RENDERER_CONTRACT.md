# RENDERER_CONTRACT.md

Status: FINAL CODEX HANDOFF PACK v2. Approved for Codex handoff. Clinical release remains HOLD unless stated otherwise.
Date: 2026-07-09

## Purpose

Force the website to render product design from data.

## Renderer must support

- Home
- Library
- Station
- Review
- Journey

## Renderer must not

- hard-code Case 001
- render hidden guide before Finish
- render all Review stages at once
- render Station as one scrolling document
- render reveal categories as raw accordion dump
- render Journey as a status table
- render Library as one generic station card

## Required renderer proof

- source audit
- visual audit
- mobile audit
- JSON loading audit
- forbidden feature scan
- screenshot proof

## Product render rule

If source rendering passes but visual simulation fails, the build fails.
