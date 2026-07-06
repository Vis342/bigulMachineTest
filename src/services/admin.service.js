const orderRepository = require('../repositories/order.repository');

class AdminService {
  async listOrders(query) {
    return orderRepository.findAll(query);
  }
}

module.exports = new AdminService();
