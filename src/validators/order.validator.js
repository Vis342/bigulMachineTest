const { body, query } = require('express-validator');
const { ORDER_TYPES } = require('../constants/statuses');

const createOrderRules = [
  body('symbol').trim().notEmpty().withMessage('Symbol is required'),
  body('orderType').trim().isIn(Object.values(ORDER_TYPES)).withMessage('Order type must be BUY or SELL'),
  body('quantity').isFloat({ gt: 0 }).withMessage('Quantity must be greater than 0'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be greater than 0')
];

const updateOrderRules = [
  body('symbol').optional().trim().notEmpty().withMessage('Symbol cannot be empty'),
  body('orderType').optional().trim().isIn(Object.values(ORDER_TYPES)).withMessage('Order type must be BUY or SELL'),
  body('quantity').optional().isFloat({ gt: 0 }).withMessage('Quantity must be greater than 0'),
  body('price').optional().isFloat({ gt: 0 }).withMessage('Price must be greater than 0')
];

const listQueryRules = [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1 }).withMessage('Limit must be a positive integer'),
  query('sort').optional().isString(),
  query('order').optional().isIn(['ASC', 'DESC', 'asc', 'desc']).withMessage('Order must be ASC or DESC')
];

module.exports = {
  createOrderRules,
  updateOrderRules,
  listQueryRules
};
