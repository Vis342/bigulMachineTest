const bcrypt = require('bcrypt');
const { v4: uuidv4 } = require('uuid');

module.exports = {
  up: async (queryInterface) => {
    await queryInterface.bulkInsert('users', [
      {
        uuid: uuidv4(),
        name: 'Admin User',
        email: 'admin@example.com',
        password: await bcrypt.hash('AdminPass123', 12),
        role: 'ADMIN',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async (queryInterface) => {
    await queryInterface.bulkDelete('users', { email: 'admin@example.com' }, {});
  }
};
