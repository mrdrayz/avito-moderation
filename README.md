# Система управления объявлениями для модерации

Веб-приложение для модерации объявлений на платформе Авито. Упрощённая версия внутренней системы, которую используют модераторы для проверки и управления объявлениями пользователей.

![React](https://img.shields.io/badge/React-18.x-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-6.x-purple?logo=vite)
![MUI](https://img.shields.io/badge/MUI-5.x-blue?logo=mui)

## Функциональность

### Главная страница — Список объявлений (`/list`)
- Отображение объявлений в виде карточек
- Информация на карточке: изображение, название, цена, категория, дата, статус, приоритет
- Фильтрация по статусу (множественный выбор)
- Фильтрация по категории
- Фильтрация по диапазону цен
- Поиск по названию
- Сброс всех фильтров
- Сортировка по дате, цене, приоритету
- Пагинация (10 объявлений на страницу по умолчанию, на выбор 5, 10, 20, 50)
- Массовые операции (bulk actions)

### Страница детального просмотра (`/item/:id`)
- Галерея изображений с миниатюрами
- Полное описание и характеристики товара
- Информация о продавце (имя, рейтинг, количество объявлений, дата регистрации)
- История модерации с timeline
- Панель действий модератора (одобрить / отклонить / на доработку)
- Шаблоны причин отклонения
- Навигация между объявлениями
- Горячие клавиши (A — одобрить, D — отклонить, ← → — навигация)

### Страница статистики (`/stats`)
- Карточки с метриками (проверено, одобрено %, отклонено %, среднее время)
- Фильтр по периоду (сегодня / 7 дней / 30 дней)
- График активности по дням (столбчатая диаграмма)
- Круговая диаграмма распределения решений
- График по категориям проверенных объявлений

### Дополнительные возможности
- Тёмная тема с сохранением в localStorage
- Плавные анимации переходов между страницами
- Анимация появления карточек
- Progress bar при загрузке
- Отмена запросов при переходе между страницами
- Адаптивный дизайн

## Технологии

- React  18.x  UI библиотека 
- TypeScript  5.x  Типизация 
- Vite  6.x  Сборщик 
- React Router  6.x  Роутинг 
- Material-UI  5.x  UI компоненты 
- Zustand  4.x  Стейт-менеджмент 
- Axios  1.x  HTTP-клиент 
- Recharts  2.x  Графики 
- Framer Motion  11.x  Анимации 
- Vitest  4.x  Тестирование 
- ESLint  9.x  Линтер 
- Prettier  3.x  Форматирование 

### Обоснование выбора технологий

- **Zustand** — выбран вместо Redux за простоту и минимальный boilerplate. Для приложения такого масштаба Zustand обеспечивает всю необходимую функциональность с минимумом кода.

- **Material-UI** — готовая дизайн-система с большим набором компонентов, хорошей документацией и поддержкой тёмной темы из коробки.

- **Vite** — быстрый dev-сервер с HMR, оптимизированная сборка, нативная поддержка TypeScript.

- **Framer Motion** — мощная библиотека анимаций с декларативным API и отличной интеграцией с React.

- **Recharts** — простая библиотека графиков, построенная на React-компонентах, легко кастомизируется.

- **Axios** — удобный HTTP-клиент с поддержкой interceptors и отмены запросов.

## Установка и запуск

### Требования
- Node.js v20.19+ или v22.x
- npm v10+

### Клонирование репозитория

```bash
git clone https://github.com/your-username/avito-moderation.git
cd avito-moderation

# Система управления объявлениями для модерации
cd server
npm install

# Установка зависимостей клиента
cd ../client
npm install

# Запуск в режиме разработки 
Необходимо запустить клиент и сервер в двух отдельных терминалах:

Терминал 1 - сервер:
cd server
npm run dev

Сервер запустится на http://localhost:3001

Терминал 2 - клиент:
cd client
npm run dev

Клиент запустится на http://localhost:5173

Запуск тестов:
cd client
npm test

Тестами покрыты утилиты форматирования (цена, дата, время), Zustand stores (темы, фильтры, выбор объявлений), компоненты статистики, API-структура.
```

## 🌐 Демо

**Ссылка:** https://avito-moderation.onrender.com

> **Примечание:** Это демо-версия с данными в памяти. 
> Изменения не сохраняются после перезапуска сервера.
> Первая загрузка может занять ~30 секунд (холодный старт Render).

## Демонстрация работы

### Список объявлений
Главная страница с карточками объявлений, фильтрами и пагинацией.
<img width="1521" height="942" alt="image" src="https://github.com/mrdrayz/avito-moderation/blob/main/demo-images/mainLight.png" />
<img width="1521" height="942" alt="image" src="https://github.com/mrdrayz/avito-moderation/blob/main/demo-images/mainDark.png" />

### Детальный просмотр
Страница объявления с галереей, информацией о продавце и панелью модератора.
<img width="1521" height="942" alt="image" src="https://github.com/mrdrayz/avito-moderation/blob/main/demo-images/ad.png" />
<img width="1521" height="942" alt="image" src="https://github.com/mrdrayz/avito-moderation/blob/main/demo-images/adDark.png" />
<img width="1521" height="942" alt="image" src="https://github.com/mrdrayz/avito-moderation/blob/main/demo-images/adFull.png" />
<img width="1521" height="942" alt="image" src="https://github.com/mrdrayz/avito-moderation/blob/main/demo-images/adFullDark.png" />

### Статистика
Страница с метриками и графиками активности.
<img width="1521" height="942" alt="image" src="https://github.com/mrdrayz/avito-moderation/blob/main/demo-images/stats.png" />
<img width="1521" height="942" alt="image" src="https://github.com/mrdrayz/avito-moderation/blob/main/demo-images/statsDark.png" />
