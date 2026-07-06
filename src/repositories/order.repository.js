const { Order, User } = require('../models');
const { buildPagination } = require('../utils/pagination');

class OrderRepository {
  async create(orderData) {
    return Order.create(orderData);
  }

  async findById(id) {
    return Order.findByPk(id);
  }

  async findByUuid(uuid) {
    return Order.findOne({ where: { uuid } });
  }

  async findByUser(userId, query = {}) {
    const { limit, offset, order } = buildPagination(query);

    return Order.findAndCountAll({
      where: { userId },
      limit,
      offset,
      order,
      include: [{ model: User, as: 'user', attributes: ['uuid', 'name', 'email'] }]
    });
  }

  async findAll(query = {}) {
    const { limit, offset, order } = buildPagination(query);
    const filters = {};

    if (query.symbol) {
      filters.symbol = query.symbol;
    }

    if (query.status) {
      filters.status = query.status;
    }

    if (query.user) {
      filters['$user.email$'] = query.user;
    }

    return Order.findAndCountAll({
      where: filters,
      limit,
      offset,
      order,
      include: [{ model: User, as: 'user', attributes: ['uuid', 'name', 'email'] }]
    });
  }

  async update(order, changes) {
    return order.update(changes);
  }
}

module.exports = new OrderRepository();
