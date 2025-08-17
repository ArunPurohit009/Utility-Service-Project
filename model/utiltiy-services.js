const { DataTypes } = require('sequelize');
const database = require('../config/database');
const User = require('./user');

const utiltiyServices = database.sequelize.define('utility_services', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  type: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}, {
  tableName: 'utility_services',     // Optional: force table name
  timestamps: true,       // Adds createdAt and updatedAt
});

utiltiyServices.hasMany(User , {foreignKey : 'service_type'})
module.exports = utiltiyServices;