# 🚀 Utility Service Project

A **Node.js + Express + PostgreSQL** project with **Sequelize ORM**, **JWT authentication**, and **Redis caching**.  
This project follows a clean **Controller–Service–Route** architecture for scalability and maintainability.

---

## 📌 Features
- ✅ User **Signup** & **Login** with JWT authentication  
- ✅ Role-based access control (`user`, `admin`, `super_admin`)  
- ✅ Protected routes for **Booking**, **Profile**, and **Utility** modules  
- ✅ PostgreSQL with Sequelize ORM  
- ✅ Redis caching support  
- ✅ Well-structured MVC-style project  

---

## 🛠️ Tech Stack
- **Backend:** Node.js, Express  
- **Database:** PostgreSQL (via Sequelize ORM)  
- **Cache:** Redis  
- **Authentication:** JWT (JSON Web Token)  
- **Password Security:** bcryptjs  

---

## 📂 Project Structure
Utility-Service-Project/
│── config/ # Database & Redis configuration
│── controllers/ # Request handlers (business logic)
│── middleware/ # Auth & role-based access
│── models/ # Sequelize models
│── routes/ # API routes
│── services/ # Service layer
│── app.js # Main entry point
│── .env # Environment variables
│── package.json
│── README.md


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/ArunPurohit009/Utility-Service-Project.git
cd Utility-Service-Project


2️⃣ Install dependencies
npm install

3️⃣ Configure environment variables

Create a .env file in the root directory:

PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=utility_service
DB_USER=postgres
DB_PASS=yourpassword
JWT_SECRET=yourStrongSecretKey
REDIS_HOST=127.0.0.1
REDIS_PORT=6379

4️⃣ Start PostgreSQL & Redis

Make sure PostgreSQL and Redis are running locally, or update .env with your cloud instance values.

5️⃣ Run the project
npm start


The server will start at:

http://localhost:3000

🔑 Authentication Flow

Signup → POST /api/v1/user/signup

{
  "username": "john",
  "password": "123456",
  "role": "user"
}


Login → POST /api/v1/user/login

{
  "username": "john",
  "password": "123456"
}


✅ Response:

{
  "token": "<JWT_TOKEN>"
}


Use the token in request headers:

Authorization: Bearer <JWT_TOKEN>

📌 API Routes
👤 User Routes (/api/v1/user)

POST /signup → Register new user

POST /login → Login & receive token

📖 Booking Routes (/api/v1/booking)

POST /all → Get all bookings (🔒 Protected)

POST /details → Get booking details (🔒 Protected)

POST /register → Register new booking (🔒 Protected)

PUT /update → Update booking (🔒 Protected)

POST /complaint/register → Register complaint (🔒 Protected)

PUT /complaint/update → Update complaint (🔒 Protected)

POST /complaints/all → Get all complaints (🔒 Protected)

🧑 Profile Routes (/api/v1/profile)

GET / → Get profile info (🔒 Protected)

🔧 Utility Routes (/api/v1/utiltiy)

GET /services → Get all utility services (🔒 Protected)

GET /persons → Get all utility persons (🔒 Protected)

POST /person/details → Get utility person details (🔒 Protected)

🔒 Role-Based Access

User → Access to profile & booking

Admin → Extended access

Super Admin → Full access

Middleware checks req.user.role from JWT

⚡ Redis Usage

Redis is used for caching frequently accessed data such as utility services or bookings.
Example (in service layer):

const redis = require('../config/redis');

// Save to cache
await redis.set("utility_services", JSON.stringify(data), "EX", 3600);

// Fetch from cache
const cached = await redis.get("utility_services");

🛑 Troubleshooting

DB connection error? → Check PostgreSQL credentials in .env

Invalid JWT? → Ensure Authorization: Bearer <token> is passed

Redis not working? → Ensure Redis server is running (redis-server)

📜 License

This project is open-source and free to use.
