const HttpError = require('../utils/HttpError');

// Правила приходят из модели, поэтому подходит для любого ресурса
function validateBody(findValidationErrors, options) {
  return (req, res, next) => {
    const body = req.body;

    // Нет тела или это массив
    if (!body || Array.isArray(body)) {
      throw new HttpError(400, 'Body must be a JSON object');
    }

    const errors = findValidationErrors(body, options);
    if (errors.length > 0) {
      throw new HttpError(400, 'Validation failed', errors);
    }

    next();
  };
}

module.exports = validateBody;
