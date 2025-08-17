const { DataTypes } = require('sequelize');
const database = require('../config/database');
const bookingDetails = require('./booking-details');

const bookingStatus = database.sequelize.define('booking_status_types', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  type : {
    type : DataTypes.STRING,
    allowNull : false
  }
}, {
  tableName: 'booking_status_types',     // Optional: force table name
  timestamps: true,       // Adds createdAt and updatedAt
});

bookingTypes.hasMany(bookingDetails,{
    foreignKey : 'booking_status'
})

module.exports = bookingStatus;