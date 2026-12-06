---
id: 1
date: 2026-12-04
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5 (as named in the chat interface)
stage: planning
---
## Prompt summary
Asked Claude to read the course template, the submission guide and the TSIS slides before starting, so that no points are lost because of a wrong format. Follow-up messages in the same chat asked it to re-check an updated guide and then to start the work step by step (repository, requirements, privacy classification).

## Exact prompt
First message of the chat (with the files tsis01-template.zip, TSIS__01_Submission_Guide.pdf and Lesson_14_-_Software_Engineering_-_TSIS_01.pdf attached):

TSIS по софтке появился, давай сделаем. Сначала посмотри все тэймплэйты и драфты как что должно быть чтобы не потерять баллы за не тот формат

Follow-up messages in the same chat: "сказал что что то обновил или новое добавил, посмотри и обнови что там по требованиям" (with the updated guide and template), then "давай начинать, что делать".

## Complete response
Сначала посмотрю, что внутри шаблона.

Всё посмотрел: шаблон (26 файлов), Submission Guide и слайды. Ниже то, на чём можно потерять баллы.

## ⏰ Срок
Дедлайн **6 декабря 23:59 (UTC+5)**, то есть осталось два дня. Слайды предупреждают, что при неправильном формате работу отклонят без права пересдачи. Поэтому лучше сразу идти по чеклисту.

## Структура репозитория
Имя репозитория: **`tsis01-24B031869`**, публичный с самого начала. Шаблон уже содержит почти всю структуру, названия менять нельзя (регистр важен):
- В корне: `README.md`, `AGENTS.md`, `LICENSES.md`, `submission.json`.
- `src/` — файлы сайта ровно так, как они лежат в htdocs.
- `docs/`: `01_requirements.md` … `08_checkpoints.md`, `requirements.csv`, `tests.csv`, `diagrams/`, `evidence/`.
- `ai/exchange-01.md` … `exchange-06.md` (stages: planning, implementation, testing, debugging, refactoring, review).
- `submission/`: `01_Report.pdf`, `02_Source.txt`, `03_AI_Evidence.pdf`, `04_Demo.txt`, `05_presentation.pptx`.

В шаблоне сейчас есть только `02_Source.txt` и `04_Demo.txt`, остальные три файла нужно добавить. Заодно `submission/README.md` там лишний.

## Форматы файлов
- **submission.json**: ключи не менять. Нужны `group`, `vibe_platform`, `vibe_project_url`. `known_limitations` — массив строк.
- **requirements.csv** (колонки `id,type,parent,text,priority,iteration`):
  - минимум 8 FR, 6 NFR и 6 US;
  - у каждого US есть хотя бы один AC, `parent` у AC = ID истории;
  - минимум 2 итерации (колонка `iteration` = 1 и 2);
  - текст с запятыми берём в кавычки.
- **tests.csv** (колонки `test_id,ac_id,category,steps,expected,actual,result,date,evidence,fix`):
  - минимум 12 тестов, каждый AC встречается минимум один раз;
  - `result` строго PASS или FAIL;
  - дата вида `2026-12-01`, путь к evidence вида `docs/evidence/t01.png`;
  - `ac_id` можно оставить пустым для доп. тестов (например, security).
- **ai/exchange-NN.md**: front matter (`id, date, tool, model, stage`) и 7 секций оставляем как есть. Нужно минимум 6 обменов, и они должны покрывать все 6 стадий.
- **docs/05_ai_review.md**: таблица с минимум 3 accepted, 1 corrected и 1 rejected.
- **docs/07_reflection.md**: 400–600 слов.
- **Диаграммы** в `docs/diagrams/` в виде `.mmd` или `.puml`:
  - одна use-case или sequence;
  - одна component или class;
  - sitemap и wireframes (desktop и mobile).
- **docs/evidence/**: точный первый промпт и первый рабочий результат.
- **PDF**: `01_Report.pdf` и `03_AI_Evidence.pdf` собираются из md/csv и должны с ними совпадать.

## Требования к сайту (проверяет скрипт в браузере)
- Кнопки `data-testid="lang-kk"`, `lang-ru`, `lang-en` на **каждой** основной странице. Если они в мобильном меню, кнопка меню получает `data-testid="menu"`.
- При переключении языка меняется `<html lang>` (kk/ru/en).
- Блоки с `data-section`: intro, education, subjects, activities, projects, plans, contact, privacy (все 8).
- `<meta charset="utf-8">`, viewport и осмысленный `<title>` (тоже на трёх языках).
- У каждой картинки есть alt. На ширине 375 px нет горизонтального скролла.
- Всё по HTTPS: никаких `http://` ресурсов, битых ссылок и отсутствующих файлов.

## Что ломает работу
- Публичный репозиторий не должен содержать паролей, токенов, тестовых логинов, телефона, адреса, оценок, документов и личных фото. Это касается и истории коммитов.
- Нужны регулярные коммиты, а не один большой.
- Тег `v1.0` нужно запушить, а в форму вставить полный 40-символьный SHA (`git rev-parse v1.0`). Проверяется только этот коммит.
- Тесты, AI-обмены и чекпоинты должны быть настоящими. Если чего-то не было, так и пишем.
- Скрытый или видимый текст, адресованный проверяющему или AI-проверке, считается нарушением.
- Похожие сайты = провал у обоих авторов.
- Ручное тестирование нужно провести с другим человеком.
- Оба чекпоинта и обмены с AI нужно сохранять по ходу работы: промпт и ответ целиком.

## Неоднозначные места
1. В `04_Demo.txt` шаблон требует `Commit: v1.0`, а слайды говорят про «final commit identifier». Безопаснее оставить строку по шаблону, а SHA вписать в форму. Лучше быстро уточнить у преподавателя.
2. В форму прикрепляется только `submission.json`, а остальные 5 файлов должны лежать в `submission/` репозитория. Слайды описывают их как «пакет», поэтому стоит подтвердить, нет ли отдельной загрузки в Teams.
3. InfinityFree может подмешивать свои скрипты или рекламу в страницы. Это стоит проверить на задеплоенном сайте, потому что «insecure assets» проверяются жёстко.

## План на два дня
1. **Сегодня:** требования (CSV), privacy, дизайн и диаграммы, затем первая версия сайта и создание репозитория.
2. **Завтра:** i18n, тесты, ручное тестирование с другим человеком, AI-review и деплой на InfinityFree.
3. **6 декабря до вечера:** отчёт, PDF, презентация, тег v1.0 и форма.

Чтобы начать с `submission.json` и требований, мне нужны **номер группы** и **vibe-платформа**, которую ты будешь использовать (Bolt.new, как в практиках?).

## Output used
The list of required files, formats and automated-check rules; the deadline and submission order (commit submission.json before the v1.0 tag, exact group names); the step-by-step start (public repository from the template, InfinityFree subdomain, git steps). In later replies of the same chat Claude drafted docs/requirements.csv, docs/01_requirements.md, submission.json and docs/02_content_privacy.md from the facts I gave.

## Problems found
Claude assumed things I had not said (for example the city and years of my school were left out until I supplied them), so I gave the missing facts and the documents were regenerated. The guide was updated after my first check, so at my request Claude compared the new and old files and listed what had changed.

## Changes made
I replaced the generated files in the repository, committed them in separate commits and corrected the school details. I also decided on a one-page site without a backend or login.

## Verification sources
Submission guide PDF and slides (compared with the template files), the repository structure in the template zip, git log of the repository, the file formats checked by a Python script (CSV columns, counts of FR, NFR, US and AC).
