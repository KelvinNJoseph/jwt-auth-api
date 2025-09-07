# 🔐 JWT Auth API
A simple authentication API built with **Node.js**, **Express**, and **JWT (JSON Web Token)**.  
This project demonstrates how to implement login, token generation, and protected routes using middleware.

---

## ✨ Features
- 👤 **User login** route that generates a JWT.  
- 🔑 **JWT authentication middleware** to protect routes.  
- 🛡️ **Protected dashboard** route, accessible only with a valid token.  
- ⚡ **Custom error handling** for cleaner responses.  
- 🛠️ Environment variables managed with `.env`.  

---

## ⚙️ Setup & Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/jwt-auth-api.git
cd jwt-auth-api
### 2. Install dependencies
npm install

### 3. Set up the env
PORT=your-port-here MONGO_URI=your-mongodb-uri-here

### 4. Run Server
npm run start

###5. For development with auto-reload 
npm run dev