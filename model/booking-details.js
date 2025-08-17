const { DataTypes } = require('sequelize');
const database = require('../config/database');
const User = require('./user');
const bookingStatus = require('./booking_status_types');
const complaint = require('./complaint');

const bookingDetails = database.sequelize.define('booking_details', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  customer_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
        model: User,
        key: id
      }
  },
  booking_type_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  service_person_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
        model: User,
        key: id
      }
  },
  booking_status: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
        model: bookingStatus,
        key: id
      }
  },
  reschedule_reason: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  booking_start_date: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  booking_end_date: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}, {
  tableName: 'booking_details',     // Optional: force table name
  timestamps: true,       // Adds createdAt and updatedAt
});
bookingDetails.belongsTo(User, { foreignKey: 'customer_id', as: 'customer' });
bookingDetails.belongsTo(User, { foreignKey: 'service_person_id', as: 'provider' });
bookingDetails.belongsTo(bookingStatus, { foreignKey: 'booking_status' });
bookingDetails.hasOne(complaint, { foreignKey: 'booking_details_id' });

module.exports = bookingDetails;