const { ORDER_STATUSES } = require('../../constants/statuses');
const { ORDER_TYPES } = require('../../constants/statuses');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('orders', {
      id: {
        type: Sequelize.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
      },
      uuid: {
        type: Sequelize.UUID,
        allowNull: false,
        unique: true
      },
      userId: {
        type: Sequelize.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      },
      symbol: {
        type: Sequelize.STRING(32),
        allowNull: false
      },
      orderType: {
        type: Sequelize.ENUM('BUY', 'SELL'),
        allowNull: false
      },
      quantity: {
        type: Sequelize.DECIMAL(18, 8),
        allowNull: false
      },
      price: {
        type: Sequelize.DECIMAL(18, 8),
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM('PENDING', 'COMPLETED', 'CANCELLED'),
        allowNull: false,
        defaultValue: ORDER_STATUSES.PENDING
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      }
    });
  },
  down: async (queryInterface) => {
    await queryInterface.dropTable('orders');
  }
};
