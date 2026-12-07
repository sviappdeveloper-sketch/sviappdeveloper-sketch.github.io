# Architecture — sviapp.com (GitHub Pages)

> Owned by the architect (Claude). Implementers (Gemini / Jules) read this, but do not edit it.
> Detailed history and current state: `CLAUDE.md` (Turkish).

## Purpose
Public home for all apps; required support/privacy/deletion URLs for the stores.

## Platforms and technology
- Plain HTML/CSS on GitHub Pages.

## Repository layout
- `index.html`, `img/`, favicons.
- `<app>/index.html`, `destek.html`, `gizlilik.html`, `hesap-silme.html` per app.

## Data and backend
- None.

## Build and release
- Merge to `main` publishes.

## Product requirements (must not regress)
- All store-linked URLs keep working.

## Decisions
- One site for all apps, one folder per app.

## Workflow: architect → implementer
1. The owner tells Claude what they want (in Turkish).
2. Claude updates this file if the design changes and opens small GitHub issues labelled `gemini-task` (in English).
3. The owner asks Jules / Gemini to implement an issue. The implementer works on a `gemini/...` branch and opens a pull request.
4. Claude reviews the PR against the issue, `AGENTS.md` and this file. The owner merges only after review.
5. Merging to `main` may start builds or store uploads (see "Build and release"); version bumps and releases are done deliberately, not inside feature PRs.
