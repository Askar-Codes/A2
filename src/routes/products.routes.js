const express = require('express');
const controller = require('../controllers/products.controller');
const validateBody = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');
const { findValidationErrors } = require('../models/products.model');

const router = express.Router();

const validateAllFields = validateBody(findValidationErrors, { requireAllFields: true });
const validateSentFields = validateBody(findValidationErrors, { requireAllFields: false });

router.route('/')
  .get(controller.listProducts)
  .post(validateAllFields, controller.createProduct)
  .all(methodNotAllowed('GET', 'POST'));

router.route('/:id')
  .get(controller.getProduct)
  .put(validateAllFields, controller.replaceProduct)
  .patch(validateSentFields, controller.updateProduct)
  .delete(controller.deleteProduct)
  .all(methodNotAllowed('GET', 'PUT', 'PATCH', 'DELETE'));

module.exports = router;
