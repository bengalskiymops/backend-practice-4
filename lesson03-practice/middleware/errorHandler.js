const HttpError = require('../errors/HttpError');

function errorHandler(err, req, res, next) {
  // Ошибка парсинга JSON от express.json()
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Некорректный JSON' });
  }

  // Наши предсказуемые HTTP-ошибки
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: err.message });
  }

  // Любые непредвиденные сбои (например, /api/crash)
  console.error(err);
  res.status(500).json({ error: 'Внутренняя ошибка сервера' });
}

module.exports = errorHandler;