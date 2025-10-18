const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Parcel = sequelize.define('Parcel', {
  type: { type: DataTypes.STRING, allowNull: false },
  weight: { type: DataTypes.FLOAT, allowNull: false },
  sender: { type: DataTypes.STRING, allowNull: false },
  receiver: { type: DataTypes.STRING, allowNull: false },
  status: { type: DataTypes.STRING, allowNull: false },
  date_sent: { type: DataTypes.DATE, allowNull: false }
}, {
  tableName: 'Parcels',
  timestamps: true
});

module.exports = Parcel;
