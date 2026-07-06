const { User } = require('../models');

class UserRepository {
  async create(userData) {
    return User.create(userData);
  }

  async findByEmail(email) {
    return User.findOne({ where: { email } });
  }

  async findById(id) {
    return User.findByPk(id);
  }

  async findByUuid(uuid) {
    return User.findOne({ where: { uuid } });
  }
}

module.exports = new UserRepository();
