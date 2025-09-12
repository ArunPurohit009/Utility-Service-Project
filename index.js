const express = require('express');
const database = require('./config/database')
const app = express();
const path = require('path');
const User = require('./model/user');
const userRoutes = require('./routes/user')
const userBooking = require('./routes/booking')
const userProfile = require('./routes/profile')
const userUtility = require('./routes/utiltiy')
require('dotenv').config();
const PORT = process.env.PORT ?? 3000

app.use(express.json());



app.use('/api/v1/user' , userRoutes)
app.use('/api/v1/booking' , userBooking)
app.use('/api/v1/profile' , userProfile)
app.use('/api/v1/utiltiy' , userUtility)

app.use('/' , (req , res) => {
    res.status(200).json({
        "server" : "is working"
    })
})

app.listen(PORT , () => {
    console.log('Server Running');
})

database.dbConnect();

(async () => {
  try {
    await database.sequelize.authenticate();
    console.log('✅ Sequelize connected to PostgreSQL successfully!');

    await database.sequelize.sync({ alter: true }); // Use force: true to drop & recreate
    console.log('✅ Tables created/updated');

    // OPTIONAL: create a test user
    const user = await User.create({
      username: 'superadmin',
      password: 'test1234',
      role: 'super_admin',
    });

    console.log('🧑 User created:', user.username);

  } catch (error) {
    console.error('❌ Sequelize PostgreSQL connection failed:', error);
  } finally {
    await database.sequelize.close();
  }
})();
