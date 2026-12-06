# Evidence index

All files in this folder are real artefacts of this project. Dates are the days the evidence was created. Test IDs refer to `docs/tests.csv`, exchange numbers to `ai/`.

## Initial prompt and first usable output (Task 4)

| File | What it is | Date |
| --- | --- | --- |
| `01_initial_prompt.md` | Exact first prompt sent to Bolt.new | 2026-12-05 |
| `first_output/index.html`, `styles.css`, `translations.js`, `main.js` | The four files Bolt.new returned, unmodified (they still contain the remote `og:image` and the Kazakh word "университет" that were corrected later) | 2026-12-05 |
| `02_first_output_chat.png` | Screenshot of the Bolt.new reply (exchange 2) | 2026-12-05 |
| `02_first_output_files.png` | Screenshot of the Bolt.new file list and the terminal message "npm ENOENT" (the project has no package.json, so there was no live preview; this does not affect a static site) | 2026-12-05 |

## Test evidence

| File | What it shows | Test |
| --- | --- | --- |
| `t01_local_missing_files.png` | Local copy before the fix: no styles, language buttons not working, three ERR_FILE_NOT_FOUND errors | T-01 (FAIL, later fixed) |
| `t02_ru_deployed.png` | Deployed site in Russian | T-02 |
| `t03_console_check_375.png` | Console check at 375 px: html lang kk/ru/en, titles, no horizontal scrolling, no missing sections, no images without alt | T-03, T-06, T-07, T-08 |
| `t04_kk_deployed.png` | Deployed site in Kazakh | T-04 |
| `t05_en_deployed.png` | Deployed site in English | T-05 |
| `t09_menu_375.png` | Mobile menu open at 375 px with all eight section links | T-09 |
| `t10_keyboard_focus.png` | "Skip to content" link first in the Tab order with a visible focus frame | T-15 |
| `t11_network.png` | Network panel: four requests, all status 200, no third-party requests | T-16 |
| `t12_language_saved.png` | Local storage `preferredLang = kk` on https://24b031869.freedev.app | T-14, T-17 |
| `t13_performance.png` | Performance panel: LCP 0.07 s, CLS 0 | T-18 |
| `t14_education.png` | Education section on the deployed site | T-10 |
| `t15_contact.png` | Contact section with email and GitHub link | T-11 |
| `t16_projects.png` | Projects section with the repository link | T-12 |
| `t17_privacy.png` | Privacy section | T-13 |
| `local_ru.png`, `local_kk.png`, `local_en.png`, `local_console_375.png` | The same checks on the local copy after the file-path fix, before the site was uploaded | supporting evidence |

T-19 (test with another person) is described in `docs/04_testing.md`; it has no screenshot.

## Notes

- Screenshots contain no passwords, tokens, account e-mail addresses or hosting credentials.
- The address bar shows `?i=N` after the host name: the free host adds this parameter after its browser check (see known limitations in `submission.json`).
