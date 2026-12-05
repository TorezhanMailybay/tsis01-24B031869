# Content, privacy and ethics

The exact trilingual texts that are sent to the AI assistant are stored in
`docs/evidence/01_initial_prompt.md` (section 7). After the build, the live texts are in
`src/js/translations.js`. All translations are reviewed by the author before release.

## Content inventory (kk, ru, en)

| # | Item | en | ru | kk | Source | Owner |
|---|------|----|----|----|--------|-------|
| C-01 | Name | Torezhan Mailybay | Торежан Майлыбай | Торежан Майлыбай | Author | Author |
| C-02 | Tagline | Information Systems student at KBTU | Студент специальности «Информационные системы», КБТУ | ҚБТУ-дың «Ақпараттық жүйелер» мамандығының студенті | Author | Author |
| C-03 | Short introduction (intro) | yes | yes | yes | Written by the author, wording drafted with AI and reviewed | Author |
| C-04 | University and major | KBTU, Information Systems | КБТУ, Информационные системы | ҚБТУ, Ақпараттық жүйелер | Author | Author |
| C-05 | Previous high school (with city and years) | Lyceum No. 146, Almaty, 2013–2024 | Лицей № 146, Алматы, 2013–2024 | Алматы, №146 лицей, 2013–2024 | Author | Author |
| C-06 | Six selected subjects with one-line descriptions | yes | yes | yes | KBTU course titles given by the author; descriptions drafted with AI and checked by the author | Author |
| C-07 | Interests | Music, sport, travelling | Музыка, спорт, путешествия | Музыка, спорт, саяхат | Author | Author |
| C-08 | Achievement | 1st place, Dubai Music Festival, 2018 | 1 место, Dubai Music Festival, 2018 | 1-орын, Dubai Music Festival, 2018 | Author (certificate kept offline, not published) | Author |
| C-09 | Project card: this website with GitHub link | yes | yes | yes | Author's own public repository | Author |
| C-10 | Study plan: master's abroad | yes | yes | yes | Author | Author |
| C-11 | Contact: email and GitHub profile | torezhan34@gmail.com, GitHub | torezhan34@gmail.com, GitHub | torezhan34@gmail.com, GitHub | Author's own accounts | Author |
| C-12 | Privacy statement | yes | yes | yes | Written by the author, wording drafted with AI and reviewed | Author |
| C-13 | Navigation labels, buttons, page titles, meta descriptions | yes | yes | yes | Written by the author with AI help | Author |

Media items (photographs, icons, certificates, external components): **none are published**.
The design uses CSS and inline SVG made for this project, a system font stack and no third-party
libraries, so no external licenses apply. If this changes, every item is added to `LICENSES.md`.

## Public / private / omitted

| Detail | Class | Decision and reason |
|--------|-------|---------------------|
| Name | public | Needed to identify the author |
| University (KBTU) and major | public | Required content of the assignment |
| High school: Lyceum No. 146, Almaty, 2013–2024 | public | Required content; the author chose to publish the city and years of study (the years allow a rough estimate of age, which the author accepts) |
| Interests: music, sport, travelling | public | Harmless and relevant |
| Achievement: 1st place, Dubai Music Festival 2018 | public | Truthful claim; certificate is not published |
| Names of KBTU subjects | public | Required content; grades are not published |
| Study plan (master's abroad) | public | Harmless and relevant |
| Email torezhan34@gmail.com | public | Chosen contact method; a separate address is used, not the university or main account |
| GitHub profile and this repository | public | Public by definition; contains no private data |
| Student ID 24B031869 | public by course rule | Required in the repository name and the subdomain; it is not shown as content on the pages |
| Phone number | omitted | Private identifier |
| Home address | omitted | Private identifier |
| Grades, transcripts, certificates, documents | omitted | Forbidden by the assignment; also private |
| Private photographs, own photo | omitted | No photographs are published |
| Language choice (kk/ru/en) | stays on the visitor's device | Saved in the visitor's own browser (localStorage) so the site opens in the chosen language; it is never sent anywhere and is stated in the privacy section |
| Passwords, tokens, hosting and FTP credentials | omitted | Never stored in the repository or its history |
| Other people (teachers, friends, teammates) | omitted | No names or photos of other people are published |

## Permissions

No information or photographs about other people are published, so no permissions are needed.
Team projects and their authors are not mentioned. If a team project is added later, written or
chat permission from each teammate is obtained first and recorded here.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| ID | Area | Risk | Likelihood / impact | Mitigation |
|----|------|------|---------------------|------------|
| PR-01 | Oversharing | A public site and public repository could leak private data, also through screenshots and commit history | Medium / high | Classification table above; screenshots cropped so no private email, account IDs or credentials show; git author uses the GitHub no-reply address; review each commit before pushing |
| PR-02 | Copyright | Generated code, text or assets may copy protected material | Low / medium | No third-party images, icons, fonts or libraries; generated code is reviewed; any reused item is listed in `LICENSES.md` |
| PR-03 | False claims | AI-generated text may exaggerate or invent achievements, or describe subjects inaccurately | Medium / high | The prompt contains all facts and forbids inventing more; every sentence, subject description and translation is checked by the author; the achievement is limited to what can be proven |
| PR-04 | Bias in generated text | Generated wording may be stereotyped, flattering or uneven across languages | Medium / medium | Neutral factual wording; the three languages are compared item by item for equal meaning |
| PR-05 | Account security | Weak or reused passwords for GitHub, InfinityFree or the email could expose the site | Medium / high | Strong unique passwords and 2FA where available; no credentials in files, screenshots or the repository; no login area on the site |
| PR-06 | Spam | A visible email address can be harvested by bots | High / low | Dedicated contact address, not the main or university account; no form or database; the address can be replaced if abuse appears |

## Contact method

Visitors contact the author by email (`mailto:` link to torezhan34@gmail.com) or through the
GitHub profile. There is no contact form, so the site does not collect or store visitor data.
The phone number and home address are never shown.
