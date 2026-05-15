# Учебный планер студента

MVP клиентской части веб-приложения для планирования учебного расписания студента. Проект подготовлен для курсовой работы по дисциплине "Фронтенд-разработка" и демонстрирует работу с расписанием без обязательного запуска backend.

## Технологии

- Next.js
- React
- TypeScript
- Tailwind CSS
- App Router
- localStorage для автономного демо-режима

## Возможности

- просмотр расписания студента;
- группировка занятий по дням недели;
- фильтрация расписания по дню недели;
- добавление нового занятия;
- редактирование существующего занятия;
- удаление занятия с подтверждением;
- просмотр подробной информации о занятии;
- базовая валидация формы;
- проверка пересечения занятий по времени в рамках одного дня;
- сортировка занятий внутри дня по времени начала;
- индикатор режима работы: "API-режим" или "Демо-режим".

## Структура проекта

```text
src/
  app/
    page.tsx
    schedule/
      page.tsx
      new/page.tsx
      [id]/page.tsx
      [id]/edit/page.tsx
  entities/
    lesson/
      model/types.ts
      ui/LessonCard.tsx
      ui/LessonForm.tsx
  features/
    schedule/
      ui/DayFilter.tsx
      ui/ScheduleList.tsx
  shared/
    api/scheduleApi.ts
    constants/days.ts
    constants/lessonTypes.ts
    mock/lessons.ts
    mock/mockScheduleStorage.ts
    ui/
```

## Запуск

```bash
npm install
npm run dev
```

После запуска приложение доступно по адресу:

```text
http://localhost:3000
```

Для production-проверки:

```bash
npm run build
npm run start
```

## Переменные окружения

Пример `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8080
```

Если переменная задана, приложение сначала пытается работать с backend API:

- `GET /api/schedule`
- `GET /api/schedule/:id`
- `POST /api/schedule`
- `PUT /api/schedule/:id`
- `DELETE /api/schedule/:id`

## Fallback на mock-данные

Если backend API недоступен или `NEXT_PUBLIC_API_URL` не задан, приложение автоматически переходит в демо-режим.

Демо-режим использует `localStorage` по ключу:

```text
student_schedule_mock_lessons
```

При первом запуске хранилище инициализируется стартовыми занятиями из `src/shared/mock/lessons.ts`. Добавление, редактирование и удаление обновляют `localStorage`, поэтому изменения сохраняются после перезагрузки страницы. Если данные в `localStorage` отсутствуют или повреждены, приложение заново инициализирует стартовый набор занятий.

## Страницы

- `/` - главная страница с описанием приложения;
- `/schedule` - расписание с фильтром, группировкой и индикатором режима;
- `/schedule/new` - создание занятия;
- `/schedule/[id]` - подробная карточка занятия;
- `/schedule/[id]/edit` - редактирование занятия.

## Что показать на защите

- архитектуру проекта и разделение на `app`, `entities`, `features`, `shared`;
- работу CRUD-сценариев без backend в демо-режиме;
- fallback с backend API на localStorage;
- бейдж режима работы;
- валидацию формы и предупреждение о пересечении занятий;
- сортировку занятий по времени внутри каждого дня;
- адаптивный интерфейс на desktop и mobile.
