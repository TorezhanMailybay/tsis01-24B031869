---
id: 3
date: 2026-12-05
tool: Claude (claude.ai chat)
model: Claude Sonnet 5.5 (as named in the chat interface)
stage: testing
---
## Prompt summary
Because Bolt.new showed no preview, I asked how to check the site myself. Claude explained how to open the static site locally, which checks to make in three languages, at 375 px and with the keyboard, and gave a console script that clicks KK, RU and EN and prints html lang, title, horizontal scrolling, missing data-section blocks and images without alt.

## Exact prompt
все так как надо, как проверить сайт у меня же нету превью в болте

## Complete response
Превью в Bolt нет потому, что в проекте нет `package.json` и dev-сервера (поэтому и красный `npm error`). Для статического сайта это не проблема: он открывается прямо из файла.

## Как открыть сайт
1. В проводнике Windows открой `tsis01-template\src\` и дважды кликни `index.html`. Откроется в браузере (лучше Chrome или Edge).
2. Адрес будет вида `file:///C:/Users/...`. Скрипты и стили подгружаются, так что всё должно работать как на хостинге.

Если стили не применились, значит, файлы лежат не по тем путям. Должно быть `src\index.html`, `src\css\styles.css`, `src\js\main.js`, `src\js\translations.js`.

## Что проверить
Открой DevTools (**F12**) и сделай по порядку:

**1. Три языка (десктоп).** Нажми KK, RU, EN и пройди страницу сверху вниз. На казахском и русском не должно остаться английских слов. Допустимо только `Golang`, `Huawei`, `Dubai Music Festival`, `GitHub`, `Software Engineering`. Длинные казахские заголовки в карточках не должны вылезать за рамки.

**2. Мобильный экран.** В DevTools нажми значок телефона (**Ctrl+Shift+M**) и выбери ширину **375**. Проверь:
- нет горизонтальной полосы прокрутки;
- кнопки KK/RU/EN видны сразу;
- кнопка Menu открывает список разделов, а клик по пункту закрывает его и ведёт к разделу.

**3. Клавиатура.** Нажимай Tab: сначала должна появиться ссылка «Skip to content», дальше фокус идёт по кнопкам и ссылкам с видимой жёлтой рамкой.

**4. Консоль.** Вкладка Console не должна показывать красных ошибок. Вкладка Network после обновления страницы не должна содержать запросов к `bolt.new` и красных (404) строк.

## Быстрая автопроверка
Вкладка **Console**, вставь целиком и нажми Enter (Chrome может попросить сначала набрать `allow pasting`):

```js
(async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const rows = [];
  for (const l of ['kk','ru','en']) {
    document.querySelector(`[data-testid="lang-${l}"]`).click();
    await wait(100);
    rows.push({
      clicked: l,
      htmlLang: document.documentElement.lang,
      title: document.title,
      noHorizontalScroll: document.documentElement.scrollWidth <= document.documentElement.clientWidth
    });
  }
  console.table(rows);
  const secs = ['intro','education','subjects','activities','projects','plans','contact','privacy'];
  console.log('missing sections:', secs.filter(s => !document.querySelector(`[data-section="${s}"]`)));
  console.log('images without alt:', [...document.images].filter(i => !i.hasAttribute('alt')).length);
})();
```

Ожидаемый результат: `htmlLang` равен `kk`, `ru`, `en` по строкам, `title` меняется, `noHorizontalScroll` везде `true`, `missing sections: []`, `images without alt: 0`. Запусти её один раз при ширине 375 (режим телефона) и один раз на обычной ширине.

## Что сохранить для отчёта
Это основа для `tests.csv` и `04_testing.md`, поэтому сохраняй как реальные доказательства в `docs/evidence/`:
- скриншоты сайта в KK, RU и EN (десктоп);
- скриншоты на 375 px (в том числе с открытым меню);
- скриншот результата проверки в консоли.

Называй их по схеме `t01.png`, `t02.png` … (как в шаблоне `tests.csv`). Какие скриншоты за какой тест отвечают, мы соотнесём позже. Если что-то не сработает, пришли скриншот и текст ошибки, и мы разберём это как реальный debugging-обмен.

Когда локальная проверка пройдёт, переходим к загрузке на InfinityFree.

## Output used
The local check procedure and the console script. I ran the script in Chrome DevTools at 375 px and the results became tests T-03, T-06, T-07 and T-08; the screenshots are in docs/evidence/.

## Problems found
The first run showed html lang staying 'en' and 3 ERR_FILE_NOT_FOUND errors (see exchange 4). The mobile-menu and keyboard checks are not covered by the script, so they remain manual checks.

## Changes made
I turned the checks into rows of docs/tests.csv and kept the screenshots as evidence. Tests that I had not run yet were not written as passed.

## Verification sources
Chrome DevTools console output and screenshots, docs/tests.csv, the requirement IDs in docs/requirements.csv.
