const express = require('express');
const router = express.Router();
const HttpError = require('../errors/HttpError');

const authors = [
  { id: 1, name: 'Лев Толстой', country: 'Россия' },
  { id: 2, name: 'Фёдор Достоевский', country: 'Россия' },
  { id: 3, name: 'Михаил Булгаков', country: 'Россия' }
];

// GET /api/authors
router.get('/', (req, res) => {
  res.status(200).json(authors);
});

// GET /api/authors/:id
router.get('/:id', (req, res, next) => {
  const id = Number(req.params.id);
  const author = authors.find((a) => a.id === id);

  if (!author) {
    return next(new HttpError(404, 'Автор не найден'));
  }

  res.status(200).json(author);
});

module.exports = router;