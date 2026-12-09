# TaskFlow — Full-Stack Task Management Application

A modern, full-stack task management application built with **React (Vite + Tailwind CSS)**, **Node.js + Express**, and **MongoDB (Mongoose)**. Designed with a clean, modular folder architecture, reusable UI components, JWT authentication, and real-time status management.

---

## Project Architecture

```text
Task/
├── client/                         # React Frontend (Vite + Tailwind CSS)
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/               # ProtectedRoute wrapper
│   │   │   ├── layout/             # Navbar
│   │   │   ├── tasks/              # StatsGrid, TaskFilters, TaskCard, TaskBoard, TaskModal, DeleteConfirmModal
│   │   │   └── ui/                 # Reusable Button, Input, Select, Badge, Modal, EmptyState, Spinner
│   │   ├── constants/              # Status, priority, and category metadata
│   │   ├── context/                # AuthContext & ToastContext
│   │   ├── pages/                  # LoginPage, RegisterPage, DashboardPage
│   │   ├── services/               # Axios client, authService, taskService
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── server/                         # Node.js + Express Backend
    ├── src/
    │   ├── config/                 # MongoDB connection (db.js)
    │   ├── controllers/            # authController.js, taskController.js
    │   ├── middleware/             # authMiddleware.js (JWT), errorMiddleware.js
    │   ├── models/                 # User.js, Task.js
    │   ├── routes/                 # authRoutes.js, taskRoutes.js
    │   ├── utils/                  # AppError.js, asyncHandler.js
    │   ├── app.js
    │   └── server.js
    └── package.json
```

---

## Key Features

- **Authentication & Route Protection**: Register, Login, JWT verification, password hashing with `bcryptjs`, and automatic redirect to `/dashboard`.
- **Task CRUD & Quick Status Updates**: Create, edit, delete, and update task status (`todo`, `in_progress`, `in_review`, `completed`) inline or via modal.
- **Grid & Kanban Board Views**: Switch seamlessly between a responsive card grid and a 4-column status board.
- **Live Analytics & Filtering**: Real-time KPI cards (Total, In Progress, Completed, Overdue), overall progress bar, search, status tabs, and priority filters.

---

## Getting Started

### Prerequisites
- **Node.js** v18+
- **MongoDB** running locally (`mongodb://127.0.0.1:27017`) or a MongoDB Atlas connection string

### 1. Start the Backend (`server/`)
```bash
cd server
npm install
# Update server/.env if using a custom MONGO_URI
npm run dev
```
The API server starts on `http://localhost:5000`.

### 2. Start the Frontend (`client/`)
```bash
cd client
npm install
npm run dev
```
The React app starts on `http://localhost:5173` (proxying `/api` requests to `http://localhost:5000`).

---

## API Endpoints

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Register a new user | Public |
| `POST` | `/api/auth/login` | Sign in and receive JWT | Public |
| `GET` | `/api/auth/me` | Get current user profile | Bearer JWT |
| `GET` | `/api/tasks` | List tasks (supports `status`, `priority`, `search`) | Bearer JWT |
| `POST` | `/api/tasks` | Create a new task | Bearer JWT |
| `GET` | `/api/tasks/:id` | Get task by ID | Bearer JWT |
| `PUT` | `/api/tasks/:id` | Update task fields | Bearer JWT |
| `PATCH` | `/api/tasks/:id/status` | Update task status | Bearer JWT |
| `DELETE` | `/api/tasks/:id` | Delete a task | Bearer JWT |

---

## Deployment (Render + Vercel)

### 1. Backend on Render (`server/`)
- **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Environment Variables:**
  - `MONGO_URI`: Your MongoDB Atlas connection string
  - `JWT_SECRET`: A strong random secret
  - `JWT_EXPIRES_IN`: `7d`
  - `CLIENT_URL`: Your Vercel frontend URL (e.g., `https://your-app.vercel.app`)

### 2. Frontend on Vercel (`client/`)
- **Root Directory:** `client`
- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:**
  - `VITE_API_URL`: Your Render backend URL + `/api` (e.g., `https://taskflow-api.onrender.com/api`)
