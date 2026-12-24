const express = require('express');
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const HttpError = require('./errors/HttpError');
const booksRouter = require('./routes/books');
const authorsRouter = require('./routes/authors');

const app = express();
const PORT = 3000;

// 1. Логгер (выше всех маршрутов)
app.use(logger);

// 2. Парсер JSON
app.use(express.json());

// 3. Базовые маршруты
app.get('/', (req, res) => {
  res.status(200).send('Express работает');
});

// 4. Подключение роутеров
app.use('/api/books', booksRouter);
app.use('/api/authors', authorsRouter);

// 5. Учебный маршрут для проверки 500 ошибки (выше 404!)
app.get('/api/crash', (req, res) => {
  throw new Error('Искусственный сбой сервера!');
});

// 6. Обработчик неизвестных маршрутов (404)
app.use((req, res, next) => {
  next(new HttpError(404, 'Маршрут не найден'));
});

// 7. Централизованный обработчик ошибок (САМЫЙ ПОСЛЕДНИЙ)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Сервер запущен на http://localhost:${PORT}`);
});