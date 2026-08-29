# Blog Application

A full-stack blog application developed using the MERN stack as part of the Syntecxhub Web Development Internship.

## Features

- User registration
- User login and authentication
- JWT-based authorization
- Create blog posts
- Rich text content
- Add images to blog posts
- View all blog posts
- View individual blog posts
- Edit own blog posts
- Delete own blog posts
- Protected routes
- Logout functionality
- Responsive and user-friendly interface

## Technologies Used

### Frontend

- React
- Vite
- React Router
- Axios
- React Quill

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- CORS
- dotenv

## Project Structure

```text
Blog Application
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── frontend
│   ├── public
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── ...
│   └── package.json
│
├── .gitignore
└── README.md