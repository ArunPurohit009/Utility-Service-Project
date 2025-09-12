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
app.use('/api/v1/utility' , userUtility)

app.use('/' , (req , res) => {
    res.status(200).json({
        "server" : "is working"
    })
})

app.listen(PORT , () => {
    console.log('Server Running');
})

database.dbConnect();

app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);

  try {
    await database.sequelize.authenticate();
    console.log('✅ Sequelize connected to PostgreSQL successfully!');

    await database.sequelize.sync({ alter: true }); 
    console.log('✅ Tables created/updated');

    // (Optional) Create a test user in dev mode
    if (process.env.NODE_ENV !== "production") {
      const [user, created] = await User.findOrCreate({
        where: { username: "superadmin" },
        defaults: {
          password: "test1234",
          role: "super_admin",
        }
      });
      if (created) {
        console.log('🧑 Test user created:', user.username);
      } else {
        console.log('ℹ️ Test user already exists');
      }
    }
  } catch (error) {
    console.error('❌ Sequelize PostgreSQL connection failed:', error);
  }
});