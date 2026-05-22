# Employee Management System - Setup Guide

## Project Structure
```
app2/
├── backend/              # Express.js backend
│   ├── config/
│   │   └── db.js        # MySQL database configuration
│   ├── routes/
│   │   ├── auth.js      # Login route
│   │   └── employees.js # Employee routes
│   ├── server.js        # Main Express server
│   ├── package.json
│   └── .env             # Database credentials
├── src/                 # React frontend
│   ├── pages/
│   │   ├── Login.js     # Login page
│   │   ├── EmployeeDashboard.js  # View employees
│   │   ├── AddEmployee.js        # Add employee form
│   │   └── MockAPI.js   # Mock API display
│   ├── App.js
│   ├── App.css
│   └── ...
└── package.json         # React dependencies
```

## Prerequisites
- Node.js (v14 or higher)
- MySQL Server running locally
- npm

## Setup Instructions

### 1. Create MySQL Database
Open MySQL terminal and run:
```sql
CREATE DATABASE employee_db;
USE employee_db;
```

### 2. Install Backend Dependencies
```bash
cd backend
npm install
```

### 3. Configure Backend
Edit `backend/.env` with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_DATABASE=employee_db
DB_PORT=3306
PORT=5000
```

### 4. Start Backend Server
From the `backend` folder:
```bash
npm start
```
Server will run on http://localhost:5000

### 5. Install Frontend Dependencies (if not already done)
From the root folder:
```bash
npm install
```

### 6. Start React App
From the root folder in a new terminal:
```bash
npm start
```
App will open at http://localhost:3000

## Usage

### Login
- **Username:** admin
- **Password:** admin123

### Pages
1. **Dashboard** - View all employees in database
2. **Add Employee** - Add new employees (Name, Email, Department)
3. **Mock API** - View test data from JSONPlaceholder API

## Routes
- `POST /api/auth/login` - User login with hardcoded credentials
- `GET /api/employees` - Fetch all employees from MySQL
- `POST /api/employees` - Add new employee to MySQL
- `GET /api/employees/mock` - Fetch mock data from JSONPlaceholder

## Features Implemented
✅ Node.js + Express backend
✅ MySQL database integration
✅ Login authentication (hardcoded: admin/admin123)
✅ Add employees to database
✅ View employees in table format
✅ Mock API integration (JSONPlaceholder)
✅ React frontend with multiple pages
✅ Responsive UI with inline styling
✅ Error handling and loading states

## Notes
- Employee table is auto-created on first backend start
- Email must be unique
- All pages are responsive
- Backend and frontend must run on separate servers (CORS enabled)
