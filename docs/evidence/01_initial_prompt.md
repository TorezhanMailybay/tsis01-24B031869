# Initial prompt for Bolt.new (exact text sent)

Tool: Bolt.new. Date sent: 2026-12-05 (update if different).
If the text below is edited before sending, save the edited text exactly as sent.

---

You are building a personal website for a university assignment (Software Engineering, KBTU). Follow every instruction exactly. Do not invent any facts, achievements, links, photos or claims beyond the content given in section 7.

## 1. Project
A single-page personal website of Torezhan Mailybay, an Information Systems student at KBTU. It must be fully available in Kazakh (kk), Russian (ru) and English (en). The final files will be uploaded as static files to an InfinityFree htdocs folder and served over HTTPS.

## 2. Technical constraints
- Plain static HTML, CSS and vanilla JavaScript only. No React, no Vite or any build step, no npm packages, no CSS frameworks, no CDN scripts, no external fonts, no analytics, no cookies. Use a system font stack.
- Files: index.html, css/styles.css, js/translations.js (all text for kk, ru and en in one object, kept separate from markup) and js/main.js (language switching and menu).
- No http:// URLs anywhere. No remote images. Decorative graphics must be CSS or inline SVG (aria-hidden="true"). Any <img> must have meaningful alt text.
- <meta charset="utf-8">, a viewport meta tag and a meaningful <title> that changes with the language, plus a meta description that changes with the language.
- Do not add animations or saving the language to storage yet (planned for a later iteration). No unused code, no placeholder or lorem ipsum text.

## 3. Language switching
- Three always-visible buttons in the header on the page: <button data-testid="lang-kk">KK</button>, <button data-testid="lang-ru">RU</button>, <button data-testid="lang-en">EN</button>. Do not hide them inside a menu.
- Clicking a button changes ALL visible text without a page reload, sets document.documentElement.lang to "kk", "ru" or "en", updates document.title and the meta description, and marks the active button with aria-pressed="true". Keep the visitor at the same scroll position.
- Default language: en.
- On small screens the section navigation may collapse behind a button <button data-testid="menu">; the language buttons must stay visible.

## 4. Page structure
Semantic landmarks: <header>, <nav>, <main>, <footer>, plus a "skip to content" link. Exactly one <h1> (the name). The main content has eight blocks, each as <section data-section="NAME" id="NAME"> with an <h2>, in this order: intro, education, subjects, activities, projects, plans, contact, privacy. The navigation links jump to these sections.

## 5. Responsiveness and accessibility
- No horizontal scrolling on a 375 px wide screen. Use relative units, flexbox or grid, and max-width: 100% for any media.
- Visible keyboard focus, buttons operable by keyboard, text contrast of at least 4.5:1, readable font sizes on mobile.

## 6. Visual direction (make it original, not a generic template)
A calm, modern look inspired by music and travel. Deep navy background (#0f1b2d) with off-white text and one warm amber accent (#f2a900). A subtle sound-wave decoration made with inline SVG or CSS in the header area. Cards for subjects, generous spacing, rounded corners. Keep it clean and fast.

## 7. Content (use exactly; do not add anything else)

### Names and metadata
- Name: en "Torezhan Mailybay", ru "Торежан Майлыбай", kk "Торежан Майлыбай"
- Page title: en "Torezhan Mailybay — Information Systems student, KBTU" / ru "Торежан Майлыбай — студент Информационных систем, КБТУ" / kk "Торежан Майлыбай — ҚБТУ ақпараттық жүйелер студенті"
- Meta description: en "Personal website of Torezhan Mailybay, Information Systems student at KBTU." / ru "Персональный сайт Торежана Майлыбая, студента специальности «Информационные системы» КБТУ." / kk "ҚБТУ «Ақпараттық жүйелер» мамандығының студенті Торежан Майлыбайдың жеке сайты."
- Tagline: en "Information Systems student at KBTU" / ru "Студент специальности «Информационные системы», КБТУ" / kk "ҚБТУ-дың «Ақпараттық жүйелер» мамандығының студенті"
- Navigation labels (in section order): en About, Education, Subjects, Interests, Projects, Plans, Contact, Privacy / ru Обо мне, Образование, Курсы, Интересы, Проекты, Планы, Контакты, Конфиденциальность / kk Мен туралы, Білім, Курстар, Қызығушылықтар, Жобалар, Жоспарлар, Байланыс, Құпиялылық
- Skip link: en "Skip to content" / ru "Перейти к содержимому" / kk "Мазмұнға өту"
- Menu button label: en "Menu" / ru "Меню" / kk "Мәзір"
- Footer: "© 2026 Torezhan Mailybay" (en) / "© 2026 Торежан Майлыбай" (ru, kk)

### intro
- en: "Hi, I'm Torezhan Mailybay, an Information Systems student at Kazakh-British Technical University (KBTU). I enjoy music, sport and travelling, and I plan to continue my studies with a master's degree abroad."
- ru: "Привет, я Торежан Майлыбай, студент специальности «Информационные системы» Казахстанско-Британского технического университета (КБТУ). Я увлекаюсь музыкой, спортом и путешествиями и планирую продолжить обучение в магистратуре за границей."
- kk: "Сәлем, мен Торежан Майлыбай, Қазақстан-Британ техникалық университетінің (ҚБТУ) «Ақпараттық жүйелер» мамандығының студентімін. Мен музыканы, спортты және саяхатты жақсы көремін, оқуымды шетелде магистратурада жалғастыруды жоспарлап отырмын."

### education (heading: Education / Образование / Білім)
- en: "Kazakh-British Technical University (KBTU) — major: Information Systems" ; "Lyceum No. 146, Almaty — previous high school (2013–2024)"
- ru: "Казахстанско-Британский технический университет (КБТУ) — специальность «Информационные системы»" ; "Лицей № 146, Алматы — предыдущая школа (2013–2024)"
- kk: "Қазақстан-Британ техникалық университеті (ҚБТУ) — «Ақпараттық жүйелер» мамандығы" ; "Алматы, №146 лицей — бұрынғы мектеп (2013–2024)"

### subjects (heading: Selected learning portfolio / Избранные курсы / Таңдаулы курстар; intro line: en "Courses I have studied or am currently studying." / ru "Курсы, которые я изучал или изучаю сейчас." / kk "Мен оқыған немесе қазір оқып жатқан курстар.")
Show as six cards: title and one-line description.
1. en "Golang Application Development" — "Building backend applications in Go: goroutines, channels and memory management." | ru "Разработка приложений на Golang" — "Разработка приложений на Go: горутины, каналы и управление памятью." | kk "Golang-да қосымшалар әзірлеу" — "Go тілінде қосымшалар жасау: горутиндер, арналар және жадты басқару."
2. en "Software Engineering" — "Requirements, design, testing and AI-assisted development of software." | ru "Программная инженерия" — "Требования, проектирование, тестирование и разработка ПО с помощью ИИ." | kk "Бағдарламалық жасақтама инженериясы" — "Талаптар, жобалау, тестілеу және жасанды интеллект көмегімен бағдарламалық жасақтама әзірлеу."
3. en "Linear Algebra for Engineers" — "Vectors, matrices and linear transformations for engineering problems." | ru "Линейная алгебра для инженеров" — "Векторы, матрицы и линейные преобразования в инженерных задачах." | kk "Инженерлерге арналған сызықтық алгебра" — "Инженерлік есептердегі векторлар, матрицалар және сызықтық түрлендірулер."
4. en "Algorithms and Data Structures" — "Core data structures and the design and analysis of algorithms." | ru "Алгоритмы и структуры данных" — "Основные структуры данных, проектирование и анализ алгоритмов." | kk "Алгоритмдер және деректер құрылымдары" — "Негізгі деректер құрылымдары, алгоритмдерді жобалау және талдау."
5. en "IT Infrastructure and Computer Networks" — "Fundamentals of computer networks and IT infrastructure." | ru "ИТ-инфраструктура и компьютерные сети" — "Основы компьютерных сетей и ИТ-инфраструктуры." | kk "АТ-инфрақұрылым және компьютерлік желілер" — "Компьютерлік желілер мен АТ-инфрақұрылымның негіздері."
6. en "Intelligent Cloud and Data Processing based on Huawei Technologies" — "Cloud computing and data processing using Huawei technologies." | ru "Интеллектуальные облачные технологии и обработка данных на базе Huawei" — "Облачные вычисления и обработка данных на технологиях Huawei." | kk "Huawei технологиялары негізіндегі зияткерлік бұлттық технологиялар және деректерді өңдеу" — "Huawei технологияларына негізделген бұлттық есептеулер және деректерді өңдеу."

### activities (heading: Interests and achievements / Интересы и достижения / Қызығушылықтар және жетістіктер)
- Interests: en "Music, sport, travelling" / ru "Музыка, спорт, путешествия" / kk "Музыка, спорт, саяхат"
- Achievement: en "1st place, Dubai Music Festival, 2018" / ru "1 место, Dubai Music Festival, 2018" / kk "1-орын, Dubai Music Festival, 2018"

### projects (heading: Projects / Проекты / Жобалар)
One card, with a link to https://github.com/TorezhanMailybay/tsis01-24B031869 (open in the same tab or with rel="noopener"):
- en: "This website — a university project for the Software Engineering course, built with an AI coding assistant. The source code is public on GitHub."
- ru: "Этот сайт — учебный проект по курсу Software Engineering, созданный с помощью ИИ-ассистента. Исходный код открыт на GitHub."
- kk: "Осы сайт — Software Engineering курсы бойынша университеттік жоба, жасанды интеллект көмекшісінің көмегімен жасалған. Бастапқы код GitHub-та ашық."
Link text: en "View source on GitHub" / ru "Исходный код на GitHub" / kk "GitHub-тағы бастапқы код"

### plans (heading: Plans / Планы / Жоспарлар)
- en: "After KBTU I plan to continue my studies with a master's degree abroad."
- ru: "После КБТУ я планирую продолжить обучение в магистратуре за границей."
- kk: "ҚБТУ-дан кейін шетелде магистратурада оқуды жалғастыруды жоспарлап отырмын."

### contact (heading: Contact / Контакты / Байланыс)
- en: "The best way to reach me is by email or on GitHub." / ru: "Лучше всего связаться со мной по email или через GitHub." / kk: "Маған электрондық пошта немесе GitHub арқылы хабарласқан дұрыс."
- Email link: mailto:torezhan34@gmail.com (visible text torezhan34@gmail.com)
- GitHub link: https://github.com/TorezhanMailybay (text "GitHub")
- No contact form, no phone number, no address.

### privacy (heading: Privacy / Конфиденциальность / Құпиялылық)
- en: "This site publishes only information I chose to share: my name, university, school, interests, achievement, study plans and a contact email. I do not publish my phone number, home address, grades, documents or private photos. The site has no accounts, forms or analytics, and it does not store data about visitors."
- ru: "На сайте опубликована только та информация, которой я решил поделиться: имя, университет, школа, интересы, достижение, планы на обучение и контактный email. Я не публикую номер телефона, домашний адрес, оценки, документы и личные фото. На сайте нет аккаунтов, форм и аналитики, и он не хранит данные посетителей."
- kk: "Сайтта тек өзім бөлісуді шешкен ақпарат жарияланған: аты-жөнім, университет, мектеп, қызығушылықтар, жетістік, оқу жоспарлары және байланыс электрондық поштасы. Телефон нөмірін, үй мекенжайын, бағаларды, құжаттарды және жеке фотоларды жарияламаймын. Сайтта аккаунттар, формалар және аналитика жоқ, ол қонақтар туралы деректерді сақтамайды."

## 8. Output
Generate the complete files listed in section 2. After the code, give a short list of the files and one sentence on what each does. Do not add features, text, images or dependencies that are not requested.
    