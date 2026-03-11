# Student Course Registration Web Application

## Project Overview
- **Type:** Full-stack Web Application
- **Purpose:** Students can register, login, view courses, and enroll in them

## Technology Stack
- **Frontend:** HTML5, CSS3, JavaScript (DOM API, Fetch API)
- **Backend:** Node.js, Express.js
- **Database:** MongoDB with Mongoose ODM
- **Security:** bcryptjs for password hashing

## Getting Started
1. Install dependencies: `npm install`
2. Start MongoDB on localhost:27017
3. Run server: `npm start`
4. Visit http://localhost:3000
5. Seed courses: POST to /api/courses/seed

## Key Features
- User registration and login with secure password storage
- View available courses
- Enroll in courses
- View enrolled courses

## Project Structure
```
├── server.js          # Express server entry
├── models/           # Mongoose schemas
├── routes/           # API routes
├── public/           # Frontend files
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── courses.html
│   ├── css/style.css
│   └── js/app.js
└── package.json
```

