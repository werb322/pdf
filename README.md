# ResumeBuilder

Конструктор интерактивных резюме с drag-and-drop интерфейсом и экспортом в PDF.

## Технологический стек

- **React 18** + **TypeScript 5**
- **Vite 5** — сборка
- **@dnd-kit** — drag-and-drop
- **React Hook Form** + **Zod** — формы и валидация
- **Zustand** + persist — управление состоянием
- **html2canvas** + **jsPDF** — экспорт в PDF
- **Tailwind CSS** — стилизация

## Быстрый старт

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run dev

# Сборка для production
npm run build

# Запуск тестов
npm test
```

## Деплой на GitHub Pages

1. Создайте репозиторий на GitHub
2. Скопируйте все файлы в репозиторий
3. В настройках репозитория включите GitHub Pages (источник: GitHub Actions)
4. При каждом пуше в `main` workflow автоматически собирает и деплоит приложение

## Структура проекта

```
src/
├── components/
│   ├── editor/        # Редактор блоков (drag-and-drop, формы)
│   ├── preview/       # Превью и шаблоны резюме
│   └── ui/            # Переиспользуемые компоненты
├── store/             # Zustand store
├── schemas/           # Zod-схемы валидации
├── services/          # ExportService (PDF)
├── hooks/             # useBlockForm, useExport
├── types/             # TypeScript типы
├── constants/         # Константы и дефолтные значения
└── tests/             # Unit-тесты
```

## Возможности

- Drag-and-drop управление блоками резюме
- 7 типов блоков: Опыт, Образование, Навыки, Языки, Проекты, Достижения, Произвольный
- Валидация форм с inline-сообщениями об ошибках
- Live-превью резюме в реальном времени
- 2 шаблона оформления: Классика и Современный
- Экспорт в PDF (72 / 144 / 288 DPI, A4 / Letter)
- Автосохранение черновика в localStorage
- Адаптивный интерфейс (desktop / mobile)
