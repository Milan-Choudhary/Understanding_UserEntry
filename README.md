# User Login System

A simple full-stack user authentication project with a static frontend, Firebase Authentication, an Express API, and MySQL user storage.

## Features

- Email/password signup and login with Firebase Authentication
- Firebase ID token verification on protected API routes
- User profile save/update in MySQL
- Dashboard page that loads the authenticated user's profile
- Backend endpoint for serving Firebase web config to the frontend

## Project Structure

```text
.
|-- Backend/
|   |-- controllers/
|   |   `-- userController.js
|   |-- middleware/
|   |   `-- verifyFirebase.js
|   |-- routes/
|   |   `-- userRoutes.js
|   |-- db.js
|   |-- package.json
|   `-- server.js
|-- Frontend/
|   |-- dashboard.html
|   |-- firebase.js
|   |-- index.html
|   |-- login.html
|   |-- script.js
|   |-- signup.html
|   `-- style.css
`-- README.md
```

## Tech Stack

- Frontend: HTML, CSS, JavaScript modules
- Backend: Node.js, Express
- Authentication: Firebase Authentication
- Database: MySQL
- Packages: `express`, `cors`, `dotenv`, `firebase-admin`, `mysql2`, `nodemon`

## Prerequisites

- Node.js installed
- MySQL installed and running
- Firebase project with Email/Password authentication enabled

## Backend Setup

1. Go to the backend folder:

```bash
cd Backend
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in `Backend/`:

```env
PORT=5000

DB_HOST=localhost
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=your_database_name

FIREBASE_API_KEY=your_firebase_api_key
FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
FIREBASE_MEASUREMENT_ID=your_measurement_id
```

4. Create the MySQL database and users table:

```sql
CREATE DATABASE your_database_name;

USE your_database_name;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  firebase_uid VARCHAR(128) NOT NULL UNIQUE,
  name VARCHAR(255),
  email VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

5. Start the backend server:

```bash
npm run dev
```

The API will run at:

```text
http://localhost:5000
```

## Frontend Setup

Open the frontend pages from the `Frontend/` folder in a browser, starting with:

```text
Frontend/index.html
```

The frontend expects the backend API to be running at:

```text
http://localhost:5000/api
```

If you change the backend port, update `API_URL` in:

- `Frontend/firebase.js`
- `Frontend/script.js`

## API Endpoints

### Health Check

```http
GET /api/health
```

Returns:

```json
{
  "status": "ok"
}
```

### Firebase Config

```http
GET /api/firebase-config
```

Returns the Firebase frontend configuration from environment variables.

### Save User

```http
POST /api/users
POST /api/users/save
```

Requires a Firebase ID token:

```http
Authorization: Bearer <firebase_id_token>
```

Request body:

```json
{
  "name": "User Name",
  "email": "user@example.com"
}
```

Creates a new user or updates the existing user with the same Firebase UID.

### Get Current User

```http
GET /api/users/me
```

Requires a Firebase ID token:

```http
Authorization: Bearer <firebase_id_token>
```

Returns the logged-in user's saved profile.

## Authentication Flow

1. The frontend loads Firebase config from `/api/firebase-config`.
2. Users sign up or log in with Firebase Authentication.
3. Firebase returns an ID token.
4. The frontend sends that token to protected backend routes.
5. The backend verifies the token with `firebase-admin`.
6. User data is saved to or loaded from MySQL.

## Notes

- Do not commit `.env`, Firebase service account files, or `node_modules`.
- Email/password sign-in must be enabled in the Firebase Console.
- The backend currently initializes Firebase Admin with `FIREBASE_PROJECT_ID`.
