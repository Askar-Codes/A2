const HttpError = require('../utils/HttpError');

function sendError(res, status, message, extraFields) {
  res.status(status).json({ error: { status, message, ...extraFields } });
}

// 4 аргумента: так Express понимает, что это обработчик ошибок
function errorHandler(err, req, res, next) {
  // express.json() не смог разобрать тело
  if (err.type === 'entity.parse.failed') {
    return sendError(res, 400, 'Invalid JSON in request body');
  }

  // Ожидаемые ошибки: 400, 404, 405
  if (err instanceof HttpError) {
    return sendError(res, err.status, err.message, { details: err.details });
  }

  // Неожиданные: подробности только в консоли сервера
  console.error(req.id, err.stack);
  sendError(res, 500, 'Internal server error', { requestId: req.id });
}

module.exports = errorHandler;
