---
id: 4
date: 2026-12-05
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5 (as named in the chat interface)
stage: debugging
---
## Prompt summary
The language buttons did nothing and the page looked unstyled. I sent screenshots of the page and the console and asked what was wrong. Claude read the console errors and found the cause.

## Exact prompt
1. Три языка (десктоп). Нажми KK, RU, EN и пройди страницу сверху вниз. На казахском и русском не должно остаться английских слов. Допустимо только `Golang`, `Huawei`, `Dubai Music Festival`, `GitHub`, `Software Engineering`. Длинные казахские заголовки в карточках не должны вылезать за рамки.

на кз и русс не переключается, все на англ только

2 так как задуманно

3 сначала появляется КК

(two screenshots attached: the unstyled page and the console with the three ERR_FILE_NOT_FOUND errors)

## Complete response
Это не ошибка в коде. Причина видна в консоли на скриншоте: `styles.css`, `translations.js` и `main.js` получили `ERR_FILE_NOT_FOUND`. Страница `index.html` ищет файлы по путям `css/styles.css` и `js/main.js`, а у тебя они лежат не в этих подпапках (скорее всего, прямо в `src\`, как в `first_output`). Поэтому страница выглядит без стилей, а переключение языка ничего не делает: скрипта нет. В таблице проверки `htmlLang` везде `en` по той же причине.

## Исправление
В терминале в папке репозитория:

**1. Посмотри, что где лежит:**
```powershell
Get-ChildItem src -Recurse | Select-Object FullName
```

**2. Если `styles.css`, `main.js`, `translations.js` лежат прямо в `src\`, разложи их:**
```powershell
New-Item -ItemType Directory -Force src\css, src\js | Out-Null
Move-Item src\styles.css src\css\ -Force
Move-Item src\main.js src\js\ -Force
Move-Item src\translations.js src\js\ -Force
```

Должна получиться такая структура:
```
src\index.html
src\css\styles.css
src\js\main.js
src\js\translations.js
```
(`src\.gitkeep` можно оставить.)

**3. Убедись, что это мои исправленные файлы, а не оригиналы:**
```powershell
Select-String -Path src\index.html -Pattern "og_default"
```
Команда должна вывести **пусто**. Если нашла строку, значит, в `src` лежит оригинал Bolt, а исправленный `index.html` надо заменить заново.

**4. Обнови страницу с очисткой кэша (Ctrl+F5).** В консоли не должно остаться красных `ERR_FILE_NOT_FOUND`.

## Повторная проверка
Выполни тот же скрипт в консоли (при ширине 375 и на обычной). Теперь `htmlLang` должен быть `kk`, `ru`, `en` по строкам, а `title` разным.

**Пункты 2 и 3 тоже нужно перепроверить после исправления:**
- Пункт 2 (меню на телефоне) пока ничего не доказывает: без CSS и JS список разделов просто виден всегда. После исправления проверь, что на 375 px список скрыт, а кнопка Menu его открывает.
- Пункт 3 (Tab): сначала должна появляться ссылка «Skip to content» с жёлтой рамкой, потом KK, RU, EN. Если сейчас «Skip to content» заметна сразу, это тоже из-за отсутствия стилей. После исправления она будет скрыта и появится только при фокусе.

## Потом коммит
```powershell
git add src
git commit -m "Add site files after review fixes (remove remote og:image, fix kk, translate aria labels)"
git push
```

Если после исправления что-то всё ещё не работает, пришли скриншот консоли и вывод `Get-ChildItem src -Recurse`. Такой дефект (файлы разложены не по структуре) стоит записать в `tests.csv` и в `ai/exchange-04.md` (debugging) как реально найденный и исправленный. Не придумывай, что такого не было.

## Output used
The diagnosis: index.html loads css/styles.css, js/translations.js and js/main.js, but the files were saved directly in src/, so the browser could not find them. The steps: create src/css and src/js, move the three files, check that src/index.html has no og_default text, reload with Ctrl+F5 and run the script again.

## Problems found
None after the fix. Claude also pointed out that my menu and Tab checks proved nothing while the CSS and JavaScript were missing, so they had to be repeated.

## Changes made
I moved styles.css to src/css/ and main.js and translations.js to src/js/. After reloading, the page was styled, language switching worked and the console script returned kk, ru and en.

## Verification sources
Console errors before the fix (T-01, FAIL) and the console table after the fix (kk, ru, en and no console errors for the three files).
