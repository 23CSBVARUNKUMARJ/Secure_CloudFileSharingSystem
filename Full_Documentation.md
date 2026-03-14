# Full Project Documentation: Secure Cloud File Sharing System

![Project Architecture](project_architecture_1773072261801.png)

## 1. Project Abstract
The **Secure Cloud File Sharing System** is a robust, full-stack MERN (MongoDB, Express, React, Node.js) application designed for enterprise-grade file management and secure sharing. It implements role-based access control (RBAC), secure storage, and administrative auditing features to ensure data integrity and accessibility.

## 2. Key Features
- **Role-Based Access Control (RBAC)**: Distinct permissions for Admins and regular Users.
- **Secure File Management**: Multer-powered uploads with metadata storage in MongoDB.
- **Admin Dashboard**: Real-time overview of users, files, and login history.
- **Authentication**: JWT-based login with persistent sessions ("Remember Me") and secure password hashing using Bcrypt.
- **Password Recovery**: Integrated password reset system.
- **Auditing**: Login history tracking for security monitoring.
- **Responsive Design**: Modern, premium UI built with React and custom CSS.

## 3. Technology Stack
- **Frontend**: 
  - React.js with Vite for high performance.
  - Boxicons and Lucide for modern iconography.
  - Custom CSS for a professional, premium aesthetic.
- **Backend**: 
  - Node.js & Express.js for the RESTful API.
  - Multer for handling multipart/form-data (file uploads).
  - JWT (JSON Web Tokens) for stateless authentication.
  - Compression & Morgan for performance and logging.
- **Database**: 
  - MongoDB Atlas (Cloud) or local MongoDB instance.
  - Mongoose for ODM (Object Data Modeling).

## 4. System Architecture
The application follows a standard modular architecture:
- **Frontend**: Handles user interaction, state management (using React Hooks), and API communication.
- **Backend**: Processes requests, validates authentication, manages files on the server storage, and interacts with MongoDB.
- **Storage**: Files are stored in an `uploads/` directory on the server, while metadata (name, size, type, owner) is stored in the database.

## 5. Database Schema

### User Model
- `username`: Unique string.
- `email`: Unique string.
- `password`: Hashed string (Bcrypt).
- `role`: Enum ['user', 'admin'].
- `resetPasswordToken / Expires`: For password recovery.

### File Model
- `filename`: System-generated name.
- `originalName`: Original file name.
- `mimetype`: File type (e.g., image/png).
- `size`: File size in bytes.
- `uploadedBy`: Reference to User object.
- `filePath`: Path to the file on the server.

### Login History Model
- `userId`: Reference to User.
- `email`: User email.
- `role`: User role at time of login.
- `createdAt`: Timestamp.

## 6. API Documentation

### Auth Routes
- `POST /api/auth/register`: Register a new user.
- `POST /api/auth/login`: Authenticate user and receive JWT.
- `POST /api/auth/forgot-password`: Request password reset.
- `PUT /api/auth/reset-password/:token`: Reset password using token.

### File Routes
- `POST /api/files/`: Upload a file (Protected).
- `GET /api/files/`: Get all files (Protected).
- `GET /api/files/:id`: Download a file (Protected).
- `DELETE /api/files/:id`: Remove a file (Admin Only).

### Admin Routes
- `GET /api/admin/users`: List all users.
- `DELETE /api/admin/users/:id`: Delete a user.
- `GET /api/admin/login-history`: View all system login events.

## 7. Installation & Setup

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)
- NPM or Yarn

### Steps
1. **Clone the project & install dependencies**:
   ```bash
   # Run from root
   npm run install-all
   ```
2. **Configure Environment Variables** (`backend/.env`):
   ```
   PORT=5000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_secret_key
   ```
3. **Start the Application**:
   ```bash
   # Run both frontend and backend
   npm run dev
   ```

## 8. User Manual

### For Users:
1. **Registration**: Sign up with username and email.
2. **Dashboard**: View uploaded files and upload new files using the modern drag-and-drop or selection interface.
3. **Downloads**: Click on any file to download it securely.

### For Admins:
1. **User Management**: Access the Admin section to view all registered users and delete accounts if necessary.
2. **File Auditing**: Monitor all files uploaded to the system.
3. **Security Monitoring**: Review login history to track access patterns and detect unauthorized attempts.

---
*Documentation Generated on 2026-03-09*
