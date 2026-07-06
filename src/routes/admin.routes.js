const express = require('express');
const adminController = require('../controllers/admin.controller');
const authenticate = require('../middlewares/auth.middleware');
const adminOnly = require('../middlewares/admin.middleware');
const validate = require('../middlewares/validation.middleware');
const { listQueryRules } = require('../validators/order.validator');

const router = express.Router();

router.use(authenticate, adminOnly);
router.get('/orders', validate(listQueryRules), adminController.listOrders);

module.exports = router;
