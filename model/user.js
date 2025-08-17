const { DataTypes } = require('sequelize');
const database = require('../config/database');
const userDetails = require("../model/user-details");
const bookingDetails = require('./booking-details');
const utiltiyServices = require('./utiltiy-services');

const User = database.sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  username: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  dob: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  gender: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  verified: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  active: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  notes: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  service_type: {
    type : DataTypes.INTEGER,
    allowNull : true
  }
}, {
  tableName: 'users',     // Optional: force table name
  timestamps: true,       // Adds createdAt and updatedAt
});

User.hasOne(userDetails, { foreignKey: 'user_id', as: 'details' });
User.belongsTo(utiltiyServices, { foreignKey: 'service_type'});
User.hasMany(bookingDetails, { as : 'customer' , foreignKey: 'customer_id'});
User.hasMany(bookingDetails, { as : 'provider' , foreignKey: 'service_person_id'});
module.exports = User;