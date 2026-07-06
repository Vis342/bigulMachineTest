const express = require('express');
const orderController = require('../controllers/order.controller');
const authenticate = require('../middlewares/auth.middleware');
const validate = require('../middlewares/validation.middleware');
const { createOrderRules, updateOrderRules, listQueryRules } = require('../validators/order.validator');

const router = express.Router();

router.use(authenticate);
router.post('/', validate(createOrderRules), orderController.create);
router.get('/', validate(listQueryRules), orderController.list);
router.get('/:id', orderController.getById);
router.put('/:id', validate(updateOrderRules), orderController.update);
router.delete('/:id', orderController.delete);

module.exports = router;
