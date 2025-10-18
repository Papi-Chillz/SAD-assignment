const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Parcel = require('./Parcel');

const Payment = sequelize.define('Payment', {
  amount: {
    type: DataTypes.FLOAT,
    allowNull: false,
  },
  payment_method: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  payment_date: {
    type: DataTypes.DATE,
    allowNull: true,
  },
  transactionRef: {
    type: DataTypes.STRING,
    allowNull: true,
  }
});

// Foreign key association
Payment.belongsTo(Parcel, { foreignKey: 'parcelId', onDelete: 'SET NULL' });

module.exports = Payment;
