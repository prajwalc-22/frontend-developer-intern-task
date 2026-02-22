# Frontend Developer Intern Task

## 📌 Project Overview
This is a full-stack web application built as part of the Frontend Developer Intern assignment.  
The application includes authentication, a protected dashboard, and task management functionality.

The frontend is built with React, and the backend is built with Node.js and Express, connected to MongoDB.  
JWT is used for secure authentication and route protection.

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- Axios
- React Router DOM
- Custom CSS (Glassmorphism UI)

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- JWT Authentication
- bcrypt for password hashing

---

## ✨ Features Implemented

### Authentication
- User login with JWT
- Secure password hashing using bcrypt
- Protected routes (dashboard accessible only after login)

### Dashboard
- User-specific dashboard
- Add tasks
- View tasks
- Delete tasks
- Logout functionality

### Security
- JWT authentication middleware
- Protected backend routes
- Token validation on every request

---

## 📂 Project Structure
frontend-intern-task/
├── backend/
│ ├── models/
│ ├── routes/
│ ├── controllers/
│ ├── middleware/
│ └── server.js
│
├── frontend/
│ ├── src/
│ ├── pages/
│ └── App.jsx
│
└── README.md


## ▶️ How to Run the Project Locally

### Backend Setup
```bash
cd backend
npm install
node server.js