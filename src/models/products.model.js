const crypto = require('crypto');
const fs = require('fs/promises');
const path = require('path');

const DATA_FOLDER = path.join(__dirname, '..', '..', 'data');
const DATA_FILE = path.join(DATA_FOLDER, 'products.json');

//Правила проверки

const isNonEmptyString = (value) => typeof value === 'string' && value.trim() !== '';
const isNumberFromZero = (value) => Number.isFinite(value) && value >= 0;
const isBoolean = (value) => typeof value === 'boolean';

const fieldRules = {
  name: { isValid: isNonEmptyString, message: 'name must be a non-empty string' },
  category: { isValid: isNonEmptyString, message: 'category must be a non-empty string' },
  price: { isValid: isNumberFromZero, message: 'price must be a number >= 0' },
  inStock: { isValid: isBoolean, message: 'inStock must be a boolean' },
};

// Возвращает список всех ошибок (пустой список = всё верно)
function findValidationErrors(body, { requireAllFields }) {
  const errors = [];

  for (const [field, rule] of Object.entries(fieldRules)) {
    const value = body[field];

    if (value === undefined) {
      if (requireAllFields) {
        errors.push(`${field} is required`);
      }
    } else if (!rule.isValid(value)) {
      errors.push(rule.message);
    }
  }

  return errors;
}

// Берёт только разрешённые поля: id и даты клиент изменить не может
function pickAllowedFields(body) {
  const fields = {};

  for (const field of Object.keys(fieldRules)) {
    if (body[field] !== undefined) {
      fields[field] = body[field];
    }
  }

  return fields;
}

//  Работа с файлом

async function readProductsFromFile() {
  try {
    const text = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(text);
  } catch (error) {
    // Файла ещё нет: список пустой. Другие ошибки идут дальше
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

async function writeProductsToFile(products) {
  await fs.mkdir(DATA_FOLDER, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(products, null, 2));
}

// --- Операции с товарами ---

async function findAllProducts(category) {
  const products = await readProductsFromFile();

  if (category === undefined) {
    return products;
  }

  return products.filter(
    (product) => product.category.toLowerCase() === category.toLowerCase()
  );
}

async function findProductById(id) {
  const products = await readProductsFromFile();
  return products.find((product) => product.id === id);
}

async function createProduct(body) {
  const products = await readProductsFromFile();
  const now = new Date().toISOString();

  const newProduct = {
    id: crypto.randomUUID(),
    ...pickAllowedFields(body),
    createdAt: now,
    updatedAt: now,
  };

  products.push(newProduct);
  await writeProductsToFile(products);
  return newProduct;
}

// PUT: все поля заменяются, id и createdAt остаются
async function replaceProductById(id, body) {
  const products = await readProductsFromFile();
  const index = products.findIndex((product) => product.id === id);

  if (index === -1) {
    return null;
  }

  products[index] = {
    id,
    ...pickAllowedFields(body),
    createdAt: products[index].createdAt,
    updatedAt: new Date().toISOString(),
  };

  await writeProductsToFile(products);
  return products[index];
}

// PATCH: меняются только присланные поля
async function updateProductById(id, body) {
  const products = await readProductsFromFile();
  const index = products.findIndex((product) => product.id === id);

  if (index === -1) {
    return null;
  }

  products[index] = {
    ...products[index],
    ...pickAllowedFields(body),
    updatedAt: new Date().toISOString(),
  };

  await writeProductsToFile(products);
  return products[index];
}

// Возвращает true, если товар удалён, и false, если его не было
async function deleteProductById(id) {
  const products = await readProductsFromFile();
  const remainingProducts = products.filter((product) => product.id !== id);

  if (remainingProducts.length === products.length) {
    return false;
  }

  await writeProductsToFile(remainingProducts);
  return true;
}

module.exports = {
  findValidationErrors,
  findAllProducts,
  findProductById,
  createProduct,
  replaceProductById,
  updateProductById,
  deleteProductById,
};
