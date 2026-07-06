const ApiError = require('../helpers/apiError');
const orderRepository = require('../repositories/order.repository');
const { ORDER_STATUSES } = require('../constants/statuses');

class OrderService {
  async createOrder(payload, user) {
    const order = await orderRepository.create({
      userId: user.id,
      symbol: payload.symbol,
      orderType: payload.orderType,
      quantity: payload.quantity,
      price: payload.price,
      status: ORDER_STATUSES.PENDING
    });

    return order;
  }

  async listOrders(user, query) {
    return orderRepository.findByUser(user.id, query);
  }

  async getOrderById(uuid, user) {
    const order = await orderRepository.findByUuid(uuid);
    if (!order) {
      throw new ApiError(404, 'Order not found');
    }

    if (order.userId !== user.id) {
      throw new ApiError(403, 'Forbidden to access this order');
    }

    return order;
  }

  async updateOrder(uuid, payload, user) {
    const order = await this.getOrderById(uuid, user);
    if (order.status !== ORDER_STATUSES.PENDING) {
      throw new ApiError(422, 'Only pending orders can be updated');
    }

    return orderRepository.update(order, payload);
  }

  async cancelOrder(uuid, user) {
    const order = await this.getOrderById(uuid, user);
    if (order.status !== ORDER_STATUSES.PENDING) {
      throw new ApiError(422, 'Only pending orders can be cancelled');
    }

    return orderRepository.update(order, { status: ORDER_STATUSES.CANCELLED });
  }
}

module.exports = new OrderService();
