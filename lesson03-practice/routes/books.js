const express = require('express');
const router = express.Router();
const HttpError = require('../errors/HttpError');
const checkApiKey = require('../middleware/checkApiKey');
const requireJson = require('../middleware/requireJson');

let books = [
  { id: 1, title: 'Война и мир', author: 'Лев Толстой', year: 1869 },
  { id: 2, title: 'Преступление и наказание', author: 'Фёдор Достоевский', year: 1866 },
  { id: 3, title: 'Мастер и Маргаритa', author: 'Михаил Булгаков', year: 1967 },
  { id: 4, title: 'Анна Каренина', author: 'Лев Толстой', year: 1877 }
];

let nextId = 5;

// Middleware поиска книги по ID (Часть C4)
function findBook(req, res, next) {
  const id = Number(req.params.id);
  const book = books.find((b) => b.id === id);

  if (!book) {
    return next(new HttpError(404, 'Книга не найдена'));
  }

  req.book = book;
  next();
}

// Middleware валидации данных книги (Часть C5)
function validateBook(req, res, next) {
  const { title, author, year } = req.body || {};
  const currentYear = new Date().getFullYear();

  if (typeof title !== 'string' || title.trim() === '') {
    return next(new HttpError(400, 'Поле title обязательно и должно быть непустой строкой'));
  }
  if (typeof author !== 'string' || author.trim() === '') {
    return next(new HttpError(400, 'Поле author обязательно и должно быть непустой строкой'));
  }
  if (typeof year !== 'number' || Number.isNaN(year) || year > currentYear) {
    return next(new HttpError(400, `Поле year обязательно, должно быть числом и не больше ${currentYear}`));
  }

  next();
}

// GET /api/books
router.get('/', (req, res) => {
  let result = [...books];
  const { author, sort } = req.query;

  if (author) {
    result = result.filter((book) =>
      book.author.toLowerCase().includes(author.toLowerCase())
    );
  }

  if (sort === 'year') {
    result.sort((a, b) => a.year - b.year);
  } else if (sort === 'title') {
    result.sort((a, b) => a.title.localeCompare(b.title));
  }

  res.status(200).json(result);
});

// GET /api/books/stats (ОБЯЗАТЕЛЬНО выше /:id)
router.get('/stats', (req, res) => {
  if (books.length === 0) {
    return res.status(200).json({ count: 0, oldestYear: null, newestYear: null });
  }

  const years = books.map((b) => b.year);
  res.status(200).json({
    count: books.length,
    oldestYear: Math.min(...years),
    newestYear: Math.max(...years)
  });
});

// GET /api/books/:id
router.get('/:id', findBook, (req, res) => {
  res.status(200).json(req.book);
});

// POST /api/books (проверяем ключ -> Content-Type -> данные)
router.post('/', checkApiKey, requireJson, validateBook, (req, res) => {
  const { title, author, year } = req.body;

  const newBook = {
    id: nextId++,
    title: title.trim(),
    author: author.trim(),
    year
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /api/books/:id (проверяем ключ -> поиск книги -> Content-Type -> данные)
router.put('/:id', checkApiKey, findBook, requireJson, validateBook, (req, res) => {
  const { title, author, year } = req.body;

  req.book.title = title.trim();
  req.book.author = author.trim();
  req.book.year = year;

  res.status(200).json(req.book);
});

// DELETE /api/books/:id
router.delete('/:id', checkApiKey, findBook, (req, res) => {
  const index = books.indexOf(req.book);
  books.splice(index, 1);
  res.status(204).send();
});

module.exports = router;