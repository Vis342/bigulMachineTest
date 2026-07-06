const orderService = require('../services/order.service');
const { successResponse } = require('../utils/response');

class OrderController {
  async create(req, res, next) {
    try {
      const order = await orderService.createOrder(req.body, req.user);
      return successResponse(res, 'Order created successfully', order, 201);
    } catch (error) {
      return next(error);
    }
  }

  async list(req, res, next) {
    try {
      const result = await orderService.listOrders(req.user, req.query);
      return successResponse(res, 'Orders fetched successfully', result);
    } catch (error) {
      return next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const order = await orderService.getOrderById(req.params.id, req.user);
      return successResponse(res, 'Order fetched successfully', order);
    } catch (error) {
      return next(error);
    }
  }

  async update(req, res, next) {
    try {
      const order = await orderService.updateOrder(req.params.id, req.body, req.user);
      return successResponse(res, 'Order updated successfully', order);
    } catch (error) {
      return next(error);
    }
  }

  async delete(req, res, next) {
    try {
      const order = await orderService.cancelOrder(req.params.id, req.user);
      return successResponse(res, 'Order cancelled successfully', order);
    } catch (error) {
      return next(error);
    }
  }
}

module.exports = new OrderController();
