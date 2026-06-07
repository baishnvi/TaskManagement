# Task Management System

A modern full-stack web application developed to help users organize, track, and manage their daily tasks efficiently. The project is built using the MERN stack and provides secure user authentication along with comprehensive task management features.

## Key Functionalities

- Secure user registration and login using JWT-based authentication
- Create, edit, delete, and manage personal tasks
- Update task status between pending and completed
- Search tasks instantly using task titles
- Filter tasks based on completion status
- Paginated task listing for improved performance and usability
- Responsive design for desktop and mobile devices

## Technology Stack

### Backend

- Node.js
- Express.js
- MongoDB with Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Frontend

- React.js
- React Router DOM
- Axios
- Context API

## Project Requirements

Before running the application, ensure the following software is installed:

- Node.js (v16 or higher)
- MongoDB Server

## Installation Guide

### Clone the Project

```bash
git clone <repository-url>
cd TaskManagementSystem
```

### Backend Configuration

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory and configure the following variables:

```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your_secret_key
```

### Frontend Configuration

```bash
cd frontend
npm install
```

## Running the Application

### Start Backend Server

```bash
npm start
```

Backend server will run on:

```text
http://localhost:5001
```

### Start Frontend Application

Open a new terminal and execute:

```bash
npm start
```

Frontend application will be available at:

```text
http://localhost:3000
```

## REST API Overview

### Authentication Routes

- Register a new account
- Login existing users
- Retrieve authenticated user information

### Task Routes

- Create new tasks
- View tasks with pagination
- Search tasks by title
- Filter tasks by status
- Update task details
- Delete tasks
- Toggle task completion status

## Additional Features

- Protected routes using JWT authentication
- User-specific task management
- Optimized database queries
- Clean and responsive user interface
- Scalable project structure following MERN best practices
