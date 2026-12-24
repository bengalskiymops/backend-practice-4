# Backend Практика 4 — Middleware, роутеры и обработка ошибок

Практическая работа №4 по дисциплине «Backend ч. 1». Тема: архитектура Express-приложения — собственные middleware, вынесение маршрутов в роутеры, централизованная обработка ошибок через класс `HttpError`.

## Состав работы

| Файл / папка | Что содержит |
| --- | --- |
| `lesson03-practice/app.js` | Точка входа: порядок подключения middleware, роутеры, учебный маршрут `/api/crash`, 404 и обработчик ошибок |
| `lesson03-practice/routes/books.js` | Роутер `express.Router()` для книг: CRUD, фильтр по автору, сортировка, middleware поиска и валидации |
| `lesson03-practice/routes/authors.js` | Роутер авторов: список и поиск по id |
| `lesson03-practice/middleware/logger.js` | Логгер: метод, путь, статус-код и время обработки каждого запроса |
| `lesson03-practice/middleware/checkApiKey.js` | Проверка заголовка `x-api-key` (ключ `books-2024`), ошибка 401 |
| `lesson03-practice/middleware/requireJson.js` | Проверка заголовка `Content-Type: application/json`, ошибка 415 |
| `lesson03-practice/middleware/errorHandler.js` | Централизованный обработчик: битый JSON → 400, `HttpError` → его статус, остальное → 500 |
| `lesson03-practice/errors/HttpError.js` | Класс ошибки с HTTP-статусом |
| `lesson03-practice/answers.md` | Ответы на теоретические вопросы практики |
| `Lesson 03 - Books API.postman_collection.json` | Postman-коллекция с запросами для проверки API |

## Запуск

```bash
cd lesson03-practice
npm install
npm start     # или: npm run dev (nodemon)
```

Сервер поднимается на `http://localhost:3000`.

## Маршруты

| Метод | Адрес | Что делает |
| --- | --- | --- |
| GET | `/` | Текст «Express работает» (200) |
| GET | `/api/books` | Список книг; поддерживает `?author=` и `?sort=` |
| GET | `/api/books/:id` | Книга по id (middleware поиска); 404, если не найдена |
| POST | `/api/books` | Создание книги; требуется `x-api-key` и валидные `title`, `author`, `year` |
| PUT | `/api/books/:id` | Полное обновление книги |
| PATCH | `/api/books/:id` | Частичное обновление книги |
| DELETE | `/api/books/:id` | Удаление книги |
| GET | `/api/authors` | Список авторов (200) |
| GET | `/api/authors/:id` | Автор по id; 404, если не найден |
| GET | `/api/crash` | Учебный маршрут для демонстрации 500 ошибки |

## Тестирование

Импортируйте коллекцию `Lesson 03 - Books API.postman_collection.json` в Postman. Запросы, меняющие данные, требуют заголовок `x-api-key: books-2024`. Логи всех запросов видны в консоли сервера благодаря middleware `logger`.
