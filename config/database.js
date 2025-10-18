const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('nkhwazi_courier', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});

module.exports = sequelize;
