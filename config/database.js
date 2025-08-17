const mongoose = require('mongoose');
const Sequelize  = require('sequelize');
require('dotenv').config();

const dbConnect = async (req,res) => {
    await mongoose.connect("mongodb+srv://"+ process.env.mongoUser +":"+process.env.mongoPassword+"@cluster0.auyp8wv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
          .then(() => console.log('connect successfull'))
          .catch((error) => console.log(error));
} 

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres',
    logging: false, 
  }
);







module.exports = {dbConnect , sequelize};