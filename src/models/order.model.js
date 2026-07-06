const { v4: uuidv4 } = require('uuid');
const { ORDER_TYPES, ORDER_STATUSES } = require('../constants/statuses');

module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      autoIncrement: true,
      primaryKey: true
    },
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      allowNull: false,
      unique: true
    },
    userId: {
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: false
    },
    symbol: {
      type: DataTypes.STRING(32),
      allowNull: false
    },
    orderType: {
      type: DataTypes.ENUM('BUY', 'SELL'),
      allowNull: false,
      validate: {
        isIn: [Object.values(ORDER_TYPES)]
      }
    },
    quantity: {
      type: DataTypes.DECIMAL(18, 8),
      allowNull: false,
      validate: {
        min: 0.00000001
      }
    },
    price: {
      type: DataTypes.DECIMAL(18, 8),
      allowNull: false,
      validate: {
        min: 0.00000001
      }
    },
    status: {
      type: DataTypes.ENUM('PENDING', 'COMPLETED', 'CANCELLED'),
      allowNull: false,
      defaultValue: ORDER_STATUSES.PENDING
    }
  }, {
    tableName: 'orders',
    timestamps: true,
    hooks: {
      beforeCreate: (entity) => {
        if (!entity.uuid) {
          entity.uuid = uuidv4();
        }
      }
    }
  });

  Order.associate = (models) => {
    Order.belongsTo(models.User, { foreignKey: 'userId', as: 'user' });
  };

  return Order;
};
