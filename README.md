# UCab – Cab Booking System

An academic MERN stack project for learning cab booking system development. This repository contains the **Phase 1** project foundation — folder structure, routing, and server setup only.

## Technology Stack

### Frontend
- React 19
- Vite
- React Router DOM
- Bootstrap 5
- Axios
- React Icons

### Backend
- Node.js
- Express.js
- MongoDB (connection placeholder)
- Mongoose
- JWT (installed, not implemented)
- bcryptjs (installed, not implemented)
- multer (installed, not implemented)
- dotenv
- cors
- nodemon

## Folder Structure

```
CabBook/
├── client/                 # React frontend (Vite)
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/     # Navbar, Footer, Loading, route wrappers
│       ├── hooks/
│       ├── layouts/
│       ├── pages/          # All route pages
│       ├── services/
│       ├── styles/
│       ├── utils/
│       ├── App.jsx
│       └── main.jsx
├── server/                 # Express backend
│   ├── config/
│   ├── controllers/
│   ├── db/                 # MongoDB connection helper
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── utils/
│   ├── server.js
│   └── .env.example
└── README.md
```

## Installation

### Prerequisites
- Node.js (v18 or higher recommended)
- npm
- MongoDB (local or Atlas — optional for Phase 1)

### 1. Clone the repository

```bash
git clone <repository-url>
cd CabBook
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

```bash
cd ../server
npm install
```

### 4. Configure environment variables

Copy the example env file and update the values:

```bash
cp .env.example .env
```

Edit `server/.env`:

```
PORT=8000
MONGO_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_secret_key>
```

> **Note:** MongoDB connection is a placeholder in Phase 1. The server will start without `MONGO_URI`, but the database will not connect until you provide a valid connection string.

## How to Run Frontend

```bash
cd client
npm run dev
```

The React app runs at **http://localhost:5173** by default.

## How to Run Backend

```bash
cd server
npm run dev
```

The Express API runs at **http://localhost:8000** by default.

### Verify backend

- Root: `GET http://localhost:8000/` → `UCab Backend Running`
- Health: `GET http://localhost:8000/api/health` → `{ "status": "ok" }`

## Running Locally (Both Together)

Open two terminal windows:

**Terminal 1 — Backend:**
```bash
cd CabBook/server
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd CabBook/client
npm run dev
```

Visit **http://localhost:5173** in your browser to view the frontend.

## Phase 1 Scope

This phase includes:
- Project scaffolding and folder structure
- React routing with placeholder pages
- Express server with health check routes
- MongoDB connection helper (placeholder)
- Environment configuration templates

**Not included yet:** Authentication, CRUD, models, booking logic, payments, maps, sockets, or email.
