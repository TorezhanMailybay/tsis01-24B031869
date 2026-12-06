# Requirements baseline

Source of truth for IDs, priorities and iterations: [requirements.csv](requirements.csv).
Counts: 13 FR, 8 NFR, 9 user stories, 10 acceptance criteria, 2 iterations.

## Target audience

- Teachers and course staff who assess the work and want evidence of an engineering process.
- Recruiters, internship mentors and peers who want a short, honest profile of a KBTU Information Systems student.
- International visitors who read English, and local visitors who read Kazakh or Russian.

## User goals

- Quickly understand who the author is, what they study and what they can do.
- Read everything in Kazakh, Russian or English without losing their place.
- Find a safe way to get in touch and see projects without leaving the site unsafely.
- Trust that personal data is handled responsibly.

## Scope

A single-page personal website with eight content blocks: intro, education, subjects, activities, projects, plans, contact and privacy.
Content is available in Kazakh, Russian and English. Language switching works without a page reload. The site is static (HTML, CSS, JavaScript) and is hosted over HTTPS on an InfinityFree subdomain.
The first version is generated with an AI coding assistant (Bolt.new), then reviewed, simplified and tested by the author.

## Constraints

- Individual work; the author is responsible for every submitted line.
- Free hosting and free subdomain only (InfinityFree); no purchased hosting, domain or platform subscription.
- Only true information is published, and only details the author is comfortable making public.
- Automated checker requirements: `data-testid` language buttons, `data-section` blocks, `<html lang>` update, UTF-8, viewport meta, alt text, no horizontal scroll at 375 px, no insecure assets.
- Deadline: 6 December 2026, 23:59 (UTC+5).

## Risks

| ID | Risk | Mitigation |
|----|------|------------|
| RK-01 | Oversharing personal data in a public site and repository | Classify every detail as public, private or omitted (see 02_content_privacy.md); review before each commit |
| RK-02 | Machine translation errors in Kazakh or Russian | Author reviews all translations; consistent terminology |
| RK-03 | Generated code contains unused code, placeholders or external http assets | Inspect all generated files; remove unused parts; test over HTTPS |
| RK-04 | New InfinityFree domain not reachable immediately because of DNS propagation | Check the domain early; keep a local copy for testing |
| RK-05 | Very little time before the deadline | Small scope, prioritised backlog, two short iterations |
| RK-06 | Hosting adds ads or scripts that break automated checks | Test the deployed site; document hosting limitations |

## Exclusions

- No authentication, accounts or private area (`has_auth` is false).
- No backend, database or contact form that stores visitor data.
- No phone number, home address, grades, documents, private identifiers or private photos.
- No photographs or information about other people without their permission.

## Backlog and iterations

Priorities: high, medium, low (from requirements.csv).

**Iteration 1 (MVP): content, three languages, accessibility basics**
FR-01 to FR-11, NFR-01 to NFR-04, NFR-06, NFR-07, US-01 to US-08, AC-01 to AC-09.

**Iteration 2 (polish and hardening): persistence, animation, performance, compatibility**
FR-12, FR-13, NFR-05, NFR-08, US-09, AC-10, plus fixes for defects found in testing and review.

### What changed after supervision checkpoints

No teacher checkpoint feedback is recorded for this project (see `docs/08_checkpoints.md`). The changes between the iterations came from the author's own testing and the AI review:

- After the first local test (T-01): the CSS and JavaScript files were moved into `src/css/` and `src/js/`.
- After the AI review of the first Bolt.new output (`docs/05_ai_review.md`): the remote `og:image` was removed, the Kazakh wording was restored, the `aria-label` values were translated and the `favicon.ico` request was avoided.
- Iteration 2 (FR-12, FR-13, NFR-05): the chosen language is remembered, animations respect the reduced-motion setting, and page load time was measured; the privacy text was extended because the language is now stored in the visitor's browser.
