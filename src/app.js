const express = require('express');
const requestId = require('./middleware/requestId');
const logger = require('./middleware/logger');
const methodNotAllowed = require('./middleware/methodNotAllowed');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');
const productsRouter = require('./routes/products.routes');
const { getApiInfo } = require('./controllers/info.controller');

const app = express();

// Порядок важен: middleware выполняются сверху вниз
app.use(requestId);
app.use(logger);
app.use(express.json());

app.route('/')
  .get(getApiInfo)
  .all(methodNotAllowed('GET'));

app.use('/api/products', productsRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
