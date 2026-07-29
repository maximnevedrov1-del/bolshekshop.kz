# BolshekShop.kz — Сайт автозапчастей

## Структура сайта

```
bolshekshop-site/
├── index.html          # Главная страница (Hero, VIN, каталог, отзывы, контакты)
├── toyota.html         # Запчасти Toyota (Camry, Corolla, RAV4, LC, Prado, Hilux)
├── lexus.html          # Запчасти Lexus (RX, GX, LX, ES, IS, NX)
├── nissan.html         # Запчасти Nissan (Tiida, Almera, Qashqai, X-Trail)
├── korea.html          # Запчасти Hyundai + Kia (все модели)
├── 404.html            # Страница ошибки
├── css/
│   └── style.css       # Адаптивные стили (мобильный-first)
├── js/
│   └── main.js         # Мобильное меню, форма VIN, маска телефона
├── .htaccess           # Конфиг Apache (HTTPS, gzip, кеширование)
├── robots.txt          # Инструкции для поисковиков
├── sitemap.xml         # Карта сайта (5 страниц)
├── README.md           # Этот файл
└── ANALYTICS_SETUP.md  # Настройка GA4 + Яндекс.Метрика
```

## Быстрый запуск

### Вариант 1: Netlify Drop (2 минуты)
1. Открой https://app.netlify.com/drop
2. Перетащи **папку** `bolshekshop-site` на страницу
3. Получишь ссылку вида `bolshekshop-xxx.netlify.app`
4. В настройках подключи домен `bolshekshop.kz`

### Вариант 2: GitHub Pages
1. Создай репозиторий `bolshekshop.kz`
2. Загрузи все файлы из папки `bolshekshop-site`
3. В настройках включи GitHub Pages (ветка main, папка root)
4. Укажи домен `bolshekshop.kz`

### Вариант 3: Хостинг (Apache/Nginx)
1. Загрузи файлы через FTP на хостинг
2. Убедись, что `.htaccess` работает (для Apache)
3. Для Nginx используй конфиг из `.htaccess` как референс

## SEO на каждой странице

- **Schema.org** — AutoPartsStore, WebSite, BreadcrumbList, ItemList
- **Мета-теги** — уникальный title и description
- **Open Graph / Twitter Card**
- **Robots.txt** + **Sitemap.xml**
- **Canonical URL** на каждой странице
- **Адаптивный дизайн** — mobile-first

## Аналитика

Встроены заглушки для:
- **Google Analytics 4** (`G-XXXXXXXXXX`)
- **Яндекс.Метрика** (`XXXXXXXX`)

**Чтобы активировать:**
1. Создай аккаунты на https://analytics.google.com/ и https://metrika.yandex.ru/
2. Замени `G-XXXXXXXXXX` на реальный ID GA4 во всех HTML-файлах
3. Замени `XXXXXXXX` на реальный номер Метрики во всех HTML-файлах
4. Подробная инструкция в `ANALYTICS_SETUP.md`

## Контакты (уже настроены)

- 📞 Телефон: +7 707 247 2364
- 💬 WhatsApp: +7 707 247 2364
- 📍 Адрес: Алматы, мкр. Баянауыл 57А, ТЦ Кар Сити, 3 этаж
- ⏰ Время: Пн-Пт 9:00–18:00, Сб 9:00–16:00

## Доработка

Чтобы изменить контакты — открой HTML-файлы и найди:
- Телефон: `+7 707 247 2364`
- Адрес: `Баянауыл 57А`

## Лицензия

Сайт создан для BolshekShop.kz
