const { DataTypes } = require('sequelize');
const database = require('../config/database');

const rateAndReview = database.sequelize.define('rate_and_review', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  booking_details_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  rate: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
    min: 1,
    max: 5
   }
  },
   review: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}, {
  tableName: 'rate_and_review',     // Optional: force table name
  timestamps: true,       // Adds createdAt and updatedAt
});


module.exports = rateAndReview;