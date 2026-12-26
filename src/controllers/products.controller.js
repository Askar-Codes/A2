const productsModel = require('../models/products.model');
const HttpError = require('../utils/HttpError');

// Express 5 сам передаёт ошибки из async-функций в errorHandler

function throwIfProductNotFound(product) {
  if (!product) {
    throw new HttpError(404, 'Product not found');
  }
}

// GET /api/products?category=...
async function listProducts(req, res) {
  let { category } = req.query;

  // ?category=a&category=b даёт массив: берём первое значение
  if (Array.isArray(category)) {
    category = category[0];
  }

  const products = await productsModel.findAllProducts(category);
  res.status(200).json({ count: products.length, data: products });
}

// GET /api/products/:id
async function getProduct(req, res) {
  const product = await productsModel.findProductById(req.params.id);
  throwIfProductNotFound(product);
  res.status(200).json({ data: product });
}

// POST /api/products
async function createProduct(req, res) {
  const product = await productsModel.createProduct(req.body);
  res.status(201)
    .set('Location', `${req.baseUrl}/${product.id}`)
    .json({ data: product });
}

// PUT /api/products/:id
async function replaceProduct(req, res) {
  const product = await productsModel.replaceProductById(req.params.id, req.body);
  throwIfProductNotFound(product);
  res.status(200).json({ data: product });
}

// PATCH /api/products/:id
async function updateProduct(req, res) {
  const product = await productsModel.updateProductById(req.params.id, req.body);
  throwIfProductNotFound(product);
  res.status(200).json({ data: product });
}

// DELETE /api/products/:id
async function deleteProduct(req, res) {
  const wasDeleted = await productsModel.deleteProductById(req.params.id);
  throwIfProductNotFound(wasDeleted);
  res.status(204).end();
}

module.exports = {
  listProducts,
  getProduct,
  createProduct,
  replaceProduct,
  updateProduct,
  deleteProduct,
};
