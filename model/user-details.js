const { DataTypes } = require('sequelize');
const database = require('../config/database');
const User = require('../model/user');

const userDetails = database.sequelize.define('user_details', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id',
    },
    onDelete: 'CASCADE',
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
  },
   address: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  state: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  pincode: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }, 
  country: {
    type: DataTypes.STRING,
    allowNull: false,
  }
}, {
  tableName: 'user_details',     // Optional: force table name
  timestamps: true,       // Adds createdAt and updatedAt
});


userDetails.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = userDetails;