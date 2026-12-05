# Agent instructions

## Scope

Personal website of Torezhan Mailybay (single page, three languages: kk, ru, en). Work only inside `src/` for the site and `docs/` for documentation. Do not add features, text, images, libraries or tracking that are not in `docs/requirements.csv`. Do not invent facts about the author; all published content is in `src/js/translations.js` and was supplied by the author.

## Commands

- Open the site locally: open `src/index.html` in a browser (no build step).
- Check JavaScript syntax: `node --check src/js/main.js`.
- Check structure in the browser console: language buttons `[data-testid="lang-kk|lang-ru|lang-en"]`, sections `[data-section]`, `document.documentElement.lang`.
- Release: commit, then `git tag v1.0` and `git push origin v1.0`; get the full SHA with `git rev-parse v1.0`.

## Conventions

- Plain HTML, CSS and vanilla JavaScript. No frameworks, no npm packages, no CDN scripts, no external fonts or images.
- All visible text lives in `src/js/translations.js` with identical keys for `kk`, `ru` and `en`; markup uses `data-i18n` and `data-i18n-aria`.
- Semantic landmarks, one `h1`, `alt` text for every image, visible keyboard focus, no horizontal scrolling at 375 px.
- UTF-8 files, `<meta charset="utf-8">`, viewport meta tag, meaningful translated `<title>`.
- No `http://` URLs anywhere. Animations only inside `@media (prefers-reduced-motion: no-preference)`.
- Small commits with meaningful messages. Never commit secrets, phone number, home address, grades, documents or private photos.
- Save real AI exchanges in `ai/`; do not write fictional tests or exchanges.

## Acceptance criteria

- Buttons `data-testid="lang-kk"`, `lang-ru`, `lang-en` are visible on the page; a menu button, if present, has `data-testid="menu"`.
- Switching language changes all visible text, `<html lang>`, the title and the meta description.
- Blocks with `data-section`: intro, education, subjects, activities, projects, plans, contact, privacy.
- No horizontal scrolling at 375 px; no broken links, missing files or insecure assets; the site works over HTTPS.
- All requirements and acceptance criteria in `docs/requirements.csv` are covered by tests in `docs/tests.csv`.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
