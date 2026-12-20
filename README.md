# GeoLens — Інтерактивний атлас країн світу

Інтерактивний вебзастосунок на React для дослідження країн світу за допомогою векторної карти, каталогу, порівняння та детальних профілів країн на базі публічного **`countries.dev` API** (`https://countries.dev`).

- **Заявлений рівень:** **D**
- **Live Demo (Vercel):** https://reactfinalproject-tau.vercel.app/

## Як запустити локально

```bash
npm install
npm run dev
```

Перевірка лінтера, форматування та збірки:

```bash
npm run lint
npm run format:check
npm run build
```

## Структура проєкту

```text
world-countries-encyclopedia/
├── src/
│   ├── api/
│   │   └── countries.js          # Запити до countries.dev, нормалізація та локалізація даних
│   ├── components/
│   │   ├── CountryCard.jsx       # Картка країни в каталозі
│   │   ├── CountryList.jsx       # Список / сітка країн
│   │   ├── CountryPreviewPanel.jsx # Бічна панель швидкого перегляду країни на карті
│   │   ├── ErrorState.jsx        # Стан помилки з кнопкою повторного запиту
│   │   ├── Loader.jsx            # Індикатор завантаження
│   │   ├── Sidebar.jsx           # Навігаційна панель
│   │   ├── TopSearchBar.jsx      # Пошук та фільтрація за регіонами
│   │   └── WorldMap.jsx          # Інтерактивна SVG-карта світу (d3-geo + world-atlas)
│   ├── pages/
│   │   ├── ComparePage.jsx       # Порівняння двох країн (/compare)
│   │   ├── CountryDetailPage.jsx # Повний профіль країни (/country/:code)
│   │   ├── MapPage.jsx           # Головна сторінка з картою (/)
│   │   └── NotFoundPage.jsx      # Сторінка 404 (*)
│   ├── styles/
│   │   └── global.css            # Глобальні стилі застосунку
│   ├── utils/
│   │   ├── capitalsUk.js         # Словник українських назв столиць
│   │   └── formatters.js         # Форматування чисел, площі, регіонів та назв
│   ├── App.jsx                   # Кореневий компонент і маршрутизація
│   └── main.jsx                  # Точка входу
├── index.html
├── package.json
├── vercel.json                   # SPA rewrites для React Router на Vercel
├── vite.config.js
├── eslint.config.js
└── .prettierrc
```

## Дерево компонентів

```mermaid
flowchart TD
  App --> Sidebar
  App --> TopSearchBar
  App --> MapPage
  App --> CountryList
  App --> CountryDetailPage
  App --> ComparePage
  App --> NotFoundPage
  MapPage --> WorldMap
  MapPage --> CountryPreviewPanel
  CountryList --> CountryCard["CountryCard × N"]
  App --> Loader
  App --> ErrorState
  CountryDetailPage --> Loader
  CountryDetailPage --> ErrorState
```

## Підсумок зробленого

### Рівень E

- Створено застосунок на Vite + React з налаштованими ESLint та Prettier (`npm run lint`, `npm run format:check`).
- Реалізовано компоненти з передачею даних через `props`, керовану форму пошуку й фільтрації, списки зі стабільними ключами `key={country.cca3}` та збереження стану в `localStorage` + оновлення `document.title` через `useEffect`.
- Опубліковано застосунок на Vercel.

### Рівень D

- Налаштовано маршрутизацію на **React Router**: головна карта (`/`), каталог (`/catalog`), динамічна сторінка деталей (`/country/:code`), порівняння двох країн (`/compare`), обране (`/saved`) та сторінка 404 (`*`).
- Додано `vercel.json` із правилом `rewrites` на `/index.html` для коректного оновлення внутрішніх маршрутів.
- Винесено всі запити до публічного **`countries.dev` API** (`https://countries.dev`) в окремий модуль `src/api/countries.js` із нормалізацією даних та повною українською локалізацією назв країн, мов (`Intl.DisplayNames`) і столиць (`src/utils/capitalsUk.js`).
- Реалізовано скасування запитів через `AbortController` у `useEffect` (як для списку, так і при переході між сусідніми країнами на сторінці деталей).
- Реалізовано стани завантаження (`Loader`), помилки з кнопкою повтору (`ErrorState`) та порожнього результату.

## Використання AI

Під час розробки використовувався **Cascade (SWE-1.6 slow)** для дебагу, розбору помилок у консолі та уточнення окремих нюансів роботи React-хуків і стилів.

**У чому допомагав AI:**

- Розбір CORS-помилок `countries.dev` (перехід на `Promise.all`) та скасування запитів через `AbortController`.
- Нормалізація регіону `Polar` → `Antarctic` для карти й підбір підходу до локалізації (`Intl.DisplayNames`, `src/utils/capitalsUk.js`).
- Уточнення конфігурації `vercel.json` та розбір попереджень ESLint / Prettier.

**Що виконано самостійно:**

- Архітектура проєкту, структура файлів, компоненти інтерфейсу та стилізація.
- Маршрутизація на **React Router** (`/`, `/catalog`, `/country/:code`, `/compare`, `/saved`, 404).
- Інтеграція з **`countries.dev` API** (`src/api/countries.js`), нормалізація даних, стани `Loader`, `ErrorState` та порожнього результату.
- Інтерактивна карта (`d3-geo` + `world-atlas`) з масштабуванням, панеллю перегляду та переходами в Google Maps на столицю.
- Пошук, фільтрація за регіонами, порівняння країн, збереження в `localStorage` та оновлення `document.title`.
- Деплой на Vercel, тестування всіх сценаріїв та перевірки (`lint`, `format:check`, `build`).
