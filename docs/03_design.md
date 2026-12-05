# Design

Diagram sources are in `docs/diagrams/` (Mermaid `.mmd`, PlantUML `.puml`). They can be opened and edited in any Mermaid or PlantUML editor.

## Sitemap and wireframes

- Sitemap: `docs/diagrams/sitemap.mmd`. The site is one page (`index.html`) with eight sections reached by anchor links: intro, education, subjects, activities, projects, plans, contact, privacy. External links: the project's GitHub repository, the author's GitHub profile and a `mailto:` link.
- Desktop wireframe: `docs/diagrams/wireframe-desktop.puml`. Header with sound-wave decoration, language buttons and name, then a row of section links and the sections in a single column; subjects as a grid of cards.
- Mobile wireframe: `docs/diagrams/wireframe-mobile.puml`. One column, language buttons always visible, section links hidden behind a Menu button.

## UML diagrams

- Sequence diagram of the language-switching scenario (loading the page, reading the saved language, clicking KK, RU or EN): `docs/diagrams/language-switch-sequence.mmd`.
- Component diagram (index.html, styles.css, translations.js, main.js, localStorage, InfinityFree hosting, GitHub): `docs/diagrams/component.puml`.

## Architecture and page structure

Static website without a backend or build step.

| File | Responsibility |
| --- | --- |
| `src/index.html` | Semantic markup (`header`, `nav`, `main`, `footer`), eight `data-section` blocks, language buttons with `data-testid`, English text as the default content |
| `src/css/styles.css` | Theme (deep navy and amber), responsive layout, focus styles, reduced-motion rules |
| `src/js/translations.js` | All text for Kazakh, Russian and English in one object, separate from the markup |
| `src/js/main.js` | Language switching, mobile menu, saving the chosen language |

Elements with `data-i18n="key"` get their text from the dictionary. Elements with `data-i18n-aria="key"` get their `aria-label`.

## Navigation

A list of anchor links (`#intro` … `#privacy`) after the header. On screens up to 600 px wide the list is collapsed behind a Menu button (`data-testid="menu"`, `aria-expanded`) and closes after a link is chosen. A "Skip to content" link is the first focusable element. The language buttons are never inside the menu.

## Language switching

Clicking KK, RU or EN runs `applyLanguage(lang)` in `main.js`. It sets `<html lang>`, the page title and meta description, replaces every `data-i18n` text, updates the `aria-label` values and sets `aria-pressed` on the active button. There is no page reload, so the visitor stays at the same scroll position. The default language is English (the text already present in the HTML).

## Storage

No database, accounts or server-side storage. The only stored value is the key `preferredLang` in the visitor's own `localStorage` (iteration 2, FR-12). It is read and written inside `try/catch`, so the site works if storage is blocked. The value never leaves the browser and is mentioned in the privacy section.

## Design decisions and trade-offs

| ID | Decision | Alternatives | Trade-offs |
| --- | --- | --- | --- |
| D-01 | Plain static HTML, CSS and vanilla JavaScript | React or another framework with a build step | Files can be uploaded to InfinityFree `htdocs` as they are; nothing to install, nothing to break during deployment; few dependencies to audit. The price: no component framework, and the DOM is updated by hand |
| D-02 | All translations in one client-side object (`translations.js`), language switched by JavaScript | Separate pages per language (`/kk/`, `/ru/`, `/en/`) | One page to maintain and language changes without reload and without losing position; content stays separate from markup. The price: all three languages are downloaded at once, and without JavaScript only the English default text is shown |
| D-03 | One page with eight anchored sections | Several pages | Simplest to navigate, test and keep in sync across languages; language buttons are on the only main page. The price: a longer page and less room for large content |
| D-04 | Remember the language in `localStorage` | URL parameter or cookie | Nothing is sent to the server and no cookie banner is needed; works offline. The price: the choice is not shareable by link and is per browser |
| D-05 | Language buttons always visible in the header, not in the mobile menu | Put them in the menu | Satisfies the visitor's need to find the language switch immediately and the automated checks. The price: less free space in the header on small screens |

## Reused components

None. No third-party libraries, fonts, icons or images are used. The sound-wave decoration is inline SVG written for this project. The code was generated with Bolt.new and then reviewed and edited by the author (see `docs/05_ai_review.md` and `LICENSES.md`).
