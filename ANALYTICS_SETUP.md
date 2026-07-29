# BolshekShop — Настройка аналитики

## Google Analytics 4

### Шаг 1: Создать аккаунт
1. Перейди на https://analytics.google.com/
2. Нажми «Создать аккаунт»
3. Название аккаунта: `BolshekShop`
4. Название ресурса: `bolshekshop.kz`
5. Часовой пояс: `Казахстан (Астана, +6)`
6. Валюта: `Казахстанский тенге (KZT)`

### Шаг 2: Получить ID
1. После создания ресурса перейди в **Администратор** → **Потоки данных** → **Веб**
2. Добавь URL: `https://bolshekshop.kz`
3. Название потока: `Основной сайт`
4. Скопируй **ID измерения** (вида `G-XXXXXXXXXX`)

### Шаг 3: Установить на сайт
Замени `G-XXXXXXXXXX` в файлах:
- `index.html` (строка с `gtag('config', ...)`)
- `toyota.html`
- `lexus.html`
- `nissan.html`
- `korea.html`
- `404.html`

**Важно:** Замени ОБА вхождения в каждом файле:
1. В строке `gtag('config', 'G-XXXXXXXXXX')`
2. В строке `https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`

### Шаг 4: Проверить
1. Установи расширение **Google Tag Assistant** (Chrome)
2. Открой сайт → должно показать «Google Analytics: подключено»
3. В консоли GA появятся первые данные через 24–48 часов

---

## Яндекс.Метрика

### Шаг 1: Создать счётчик
1. Перейди на https://metrika.yandex.ru/
2. Нажми «Добавить счётчик»
3. Название: `BolshekShop`
4. Адрес сайта: `https://bolshekshop.kz`
5. Включи: Вебвизор, Карта скроллинга, Аналитика форм

### Шаг 2: Получить номер счётчика
1. После создания скопируй **номер счётчика** (вида `XXXXXXXX`)
2. Перейди в **Настройки** → **Счётчик** → скопируй номер

### Шаг 3: Установить на сайт
Замени `XXXXXXXX` в файлах:
- `index.html`
- `toyota.html`
- `lexus.html`
- `nissan.html`
- `korea.html`

**Важно:** Замени ВСЕ вхождения в каждом файле:
1. `ym(XXXXXXXX, "init", ...)`
2. `https://mc.yandex.ru/watch/XXXXXXXX` (в noscript)

### Шаг 4: Проверить
1. Установи расширение **Yandex.Metrica Inspector** (Chrome)
2. Или открой консоль браузера (F12) → введи `window.yaCounterXXXXXXXX` — должно вернуть объект
3. В Метрике появятся данные через несколько минут

---

## Google Search Console

### Шаг 1: Добавить сайт
1. Перейди на https://search.google.com/search-console
2. Нажми «Добавить ресурс» → «Домен»
3. Введи: `bolshekshop.kz`
4. Подтверди через DNS-запись (рекомендуется) или HTML-файл

### Шаг 2: Отправить sitemap
1. Перейди в **Файлы Sitemap**
2. Добавь: `https://bolshekshop.kz/sitemap.xml`
3. Нажми «Отправить»

### Шаг 3: Добавить страницы
1. Перейди в **Проверка URL**
2. Проверь каждую страницу:
   - `https://bolshekshop.kz/`
   - `https://bolshekshop.kz/toyota.html`
   - `https://bolshekshop.kz/lexus.html`
   - `https://bolshekshop.kz/nissan.html`
   - `https://bolshekshop.kz/korea.html`
3. Нажми «Запросить индексацию» для каждой

---

## Яндекс.Вебмастер

### Шаг 1: Добавить сайт
1. Перейди на https://webmaster.yandex.ru/
2. Нажми «Добавить сайт»
3. Введи: `https://bolshekshop.kz`
4. Подтверди через мета-тег (уже добавлен в index.html) или DNS

### Шаг 2: Отправить sitemap
1. Перейди в **Индексирование** → **Файлы Sitemap**
2. Добавь: `https://bolshekshop.kz/sitemap.xml`

### Шаг 3: Проверить robots.txt
1. Перейди в **Инструменты** → **Анализ robots.txt**
2. Проверь, что всё в порядке

---

## Чеклист аналитики

- [ ] Google Analytics 4 создан и настроен
- [ ] ID GA4 заменён во всех HTML-файлах
- [ ] Яндекс.Метрика создана
- [ ] Номер Метрики заменён во всех HTML-файлах
- [ ] Google Search Console — сайт добавлен
- [ ] Google Search Console — sitemap отправлен
- [ ] Google Search Console — страницы запрошены к индексации
- [ ] Яндекс.Вебмастер — сайт добавлен
- [ ] Яндекс.Вебмастер — sitemap отправлен
- [ ] Проверка работы через Tag Assistant и Yandex Inspector

---

**После настройки:**
- Данные в GA4 появятся через 24–48 часов
- Данные в Метрике — через несколько минут
- Индексация в Google — от 3 до 14 дней
- Индексация в Яндексе — от 1 до 7 дней
