# NodeJS JWT Authentication API

## Overview

This project is a **training task** built with **Node.js**, **Express.js**, **MongoDB**, **Mongoose**, **JWT**, and **bcryptjs**.

The goal of this project is to practice:

- MongoDB database integration
- User registration and login workflows
- Password hashing with bcryptjs
- JWT-based authentication
- Protected routes using middleware
- Express routing and project structure

> **Note:** This project was developed for learning and training purposes.

---

## Features

- User Registration
- User Login
- Password Hashing
- JWT Token Generation
- Authentication Middleware
- Protected Profile Route
- MongoDB Integration
- Input Validation using Validator

---

## Project Structure

```text
nodejs-jwt-auth/
│
├── src/
│   ├── controllers/
│   │   └── authController.js
│   │
│   ├── db/
│   │   └── mongoose.js
│   │
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── models/
│   │   └── user.js
│   │
│   ├── routers/
│   │   └── user.js
│   │
│   └── app.js
│
├── postman/
│   └── NodeJS-JWT-Auth.postman_collection.json
│
├── .env
├── .gitignore
├── package.json
└── README.md
```

---

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- validator
- dotenv

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd nodejs-jwt-auth
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/nodejsAuthDB
JWT_SECRET=mySecretKey
```

---

## Running the Project

```bash
nodemon src/app.js
```

---

## API Endpoints

### Register User

**POST** `/register`

Request Body:

```json
{
  "name": "Dina",
  "email": "dina97@gmail.com",
  "password": "Password123!",
  "age": 22,
  "city": "Tartus"
}
```

---

### Login User

**POST** `/login`

Request Body:

```json
{
  "email": "dina97@gmail.com",
  "password": "Password123!"
}
```

---

### Get Profile

**GET** `/profile`

Headers:

```text
Authorization: Bearer <token>
```

---

## Authentication Flow

1. User registers.
2. Password is hashed before saving.
3. JWT token is generated.
4. Token is stored in the user's tokens array.
5. Protected routes verify the token using middleware.
6. Authenticated user data becomes available through `req.user`.

---

## Testing

A Postman collection is included inside the project:

```text
postman/NodeJS JWT Auth API.postman_collection.json
```

The collection contains tests for:

- Register User
- Login User
- Get Profile
- Invalid Token
- Missing Token
- Wrong Password
- Duplicate Email

---

## Learning Objectives

This project was created to practice:

- REST API development
- Authentication and Authorization
- Middleware implementation
- MongoDB data modeling
- Secure password handling
- JWT authentication workflow

---

## License

This project is intended for educational and training purposes.
