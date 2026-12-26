function logger(req, res, next) {
  const startTime = Date.now();

  // finish: ответ отправлен, статус уже известен
  res.on('finish', () => {
    const time = new Date().toISOString();
    const shortId = req.id.slice(0, 8);
    const duration = Date.now() - startTime;
    console.log(`[${time}] ${shortId} ${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });

  next();
}

module.exports = logger;
