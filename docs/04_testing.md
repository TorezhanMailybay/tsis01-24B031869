# Testing, security and quality

Traceability from requirements to tests: `docs/requirements.csv` (AC-xx) and `docs/tests.csv` (T-xx, column `ac_id`). Only tests that were really executed are listed in `tests.csv`.

## Automated checks

- Console script run in Chrome DevTools on the deployed site at 375 px: clicks KK, RU and EN, then prints `document.documentElement.lang`, the page title and whether the page scrolls horizontally; also lists missing `data-section` blocks and images without `alt`. Results: T-03, T-06, T-07, T-08.
- Static checks run by the reviewing AI on the source files (Python and Node scripts): text contrast ratios (all pairs at least 7.1:1), no `http://` URLs, no `<img>` elements, all eight `data-section` values and the `data-testid` values present, translation keys identical in kk, ru and en, JavaScript syntax check.
- A small Node simulation of the saved-language logic (first visit, reload, invalid stored value, blocked storage). This is a logic check of `main.js`, not a browser test.
- Chrome DevTools panels on the deployed site: Network (requests and status codes, T-16), Application and Local storage (saved language, T-14) and Performance (LCP and CLS, T-18).
- Lighthouse, automated accessibility audits and cross-browser tools were not used.

## Manual user testing

Manual checks by the author are listed in `tests.csv` (T-09 to T-17). Testing with another person is test T-19.

| Tester | Date | Device and browser | Task | Observations | Defects |
| --- | --- | --- | --- | --- | --- |
| Tester A (a peer; the name can be given on request) | 2026-12-06 | PC, Chrome | 1. Find where the author studied. 2. Switch the site to Kazakh. 3. Find how to contact the author. | All three tasks were completed | No errors observed |

Browser coverage: Chrome and Yandex Browser on desktop. Firefox, Edge, Safari and phone browsers were not tested, so requirement NFR-08 is only partly checked.

## Defects and corrections

| ID | Found by | Defect | Correction | Test |
| --- | --- | --- | --- | --- |
| D-01 | Manual test (T-01) | Local page had no styles and did not switch language because `index.html` loads `css/styles.css` and `js/*.js` but the files were saved directly in `src/` | Moved the files into `src/css/` and `src/js/` | T-01 (FAIL), then T-02 to T-05 (PASS) |
| D-02 | AI review | Remote image `bolt.new/static/og_default.png` in `og:image` and `twitter:image` | Removed the tags | R-01 in `docs/05_ai_review.md` |
| D-03 | AI review | Kazakh text "университет" instead of the approved "университеті" | Corrected in `translations.js` | R-02 |
| D-04 | AI review | `aria-label` values "Language" and "Sections" stayed English in kk and ru | Added translated labels | R-03 |
| D-05 | AI review | No favicon declared, so browsers request `/favicon.ico` and the host may answer 404 | Added `<link rel="icon" href="data:,">` | R-04 |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** the site is served from `https://24b031869.freedev.app` and the secure-connection indicator is shown (T-17). The source contains no `http://` URLs, and the Network panel shows only four same-origin requests with status 200 (T-16).
- **Input validation:** the site has no forms or text inputs. The only input read by code is the stored language value, which is accepted only if it is a known key of `translations`.
- **Secrets:** no passwords, tokens, FTP or hosting credentials in the repository or in screenshots. The author's Git commits use the GitHub no-reply address.
- **Authentication:** none (`has_auth` is false), so there is no login area and no protected content.
- **Graceful failure:** if `localStorage` is blocked the site still works; if JavaScript is disabled the readable English default text stays visible; unknown language keys are ignored.
- **Backup:** source files exist in the public GitHub repository, in the Bolt.new project and on the author's computer.
