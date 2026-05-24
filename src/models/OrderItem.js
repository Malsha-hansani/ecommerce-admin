import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const OrderItem = sequelize.define('OrderItem', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  quantity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1,
  },
  unitPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  subtotal: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  orderId: {
    type: DataTypes.INTEGER,
    references: { model: 'orders', key: 'id' },
  },
  productId: {
    type: DataTypes.INTEGER,
    references: { model: 'products', key: 'id' },
  },
}, {
  tableName: 'order_items',
  timestamps: true,
});

export default OrderItem;
