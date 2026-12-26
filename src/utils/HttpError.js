// Ошибка с HTTP-статусом; в ответ её превращает errorHandler
class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

module.exports = HttpError;
