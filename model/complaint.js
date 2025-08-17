const { DataTypes } = require('sequelize');
const database = require('../config/database');

const complaint = database.sequelize.define('complaint', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  booking_details_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  complaint_type: {
    type: DataTypes.STRING,
    allowNull: false,
  },
   reason: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  complaint_status: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  remarks: {
    type: DataTypes.STRING,
    allowNull: true,
  }
}, {
  tableName: 'complaint',     // Optional: force table name
  timestamps: true,       // Adds createdAt and updatedAt
});

complaint.belongsTo(bookingDetails, { foreignKey: 'booking_details_id' });



module.exports = complaint;