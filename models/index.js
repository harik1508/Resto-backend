const sequelize = require('../config/database');
const User = require('./User');
const MenuItem = require('./MenuItem');
const Order = require('./Order');
const OrderItem = require('./OrderItem');

// Define relationships
User.hasMany(Order);
Order.belongsTo(User);

Order.belongsToMany(MenuItem, { through: OrderItem });
MenuItem.belongsToMany(Order, { through: OrderItem });

const syncDb = async () => {
  await sequelize.sync({ alter: true });
  console.log("All models were synchronized successfully.");
};

module.exports = {
  sequelize,
  syncDb,
  User,
  MenuItem,
  Order,
  OrderItem,
};
