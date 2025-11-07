# Frontend Developer Internship Task

**Tech Stack:** Next.js 15 · TypeScript · Tailwind + shadcn/ui · MongoDB · JWT Authentication

---

## 🧩 Overview

This project is a **full-stack web app** built as part of the Frontend Developer Intern assignment.
It demonstrates a complete flow — user authentication, protected dashboard, and task management (CRUD) — all integrated into a modern Next.js 15 application with a lightweight backend API layer.

---

## ✨ Features

- ✅ Register / Login / Logout (JWT authentication)
- ✅ Protected dashboard with responsive UI
- ✅ Add / Edit / Delete tasks
- ✅ Search and filter tasks by status & priority
- ✅ User profile view & edit modal
- ✅ MongoDB integration with secure password hashing
- ✅ Input validation using **Zod + React Hook Form**
- ✅ Toast notifications via **Sonner**
- ✅ Consistent light-theme UI built with **shadcn/ui**

---

## 🛠️ Tech Stack

| Layer                  | Tools                                                              |
| ---------------------- | ------------------------------------------------------------------ |
| **Frontend**           | Next.js 15 (App Router), TypeScript, TailwindCSS, shadcn/ui, Axios |
| **Backend**            | Next.js API Routes, JWT, bcrypt, Mongoose                          |
| **Database**           | MongoDB Atlas                                                      |
|                         |

---

## ⚙️ Setup & Installation

### 1️⃣ Clone the repo

```bash
git clone https://github.com/akashgupta157/frontend-intern-task.git
cd frontend-intern-task
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Add environment variables

Create a `.env.local` file in the root:

```env
MONGODB_URI=your-mongodb-connection-string
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
```

### 4️⃣ Run the development server

```bash
npm run dev
```

App will be available at **[http://localhost:3000](http://localhost:3000)**

### 5️⃣ Build for production

```bash
npm run build && npm start
```

---

## 🧠 Folder Structure

```
src/
├── app/
│   ├── api/
│   │   ├── auth/        # login/register endpoints
│   │   ├── tasks/       # CRUD endpoints
│   │   └── profile/     # user profile endpoints
│   ├── login/           # login page
│   ├── register/        # registration page
│   ├── page.tsx         # protected dashboard UI
│   └── layout.tsx
│
├── components/
│   ├── navbar.tsx       # top navigation bar with profile modal
│   ├── protected.tsx    # route guard
│   └── ui/              # shadcn components
│
├── lib/
│   ├── db.ts            # MongoDB connection
│   └── models/          # mongoose models
└── types.ts             # shared interfaces
```

---

## 📘 API Documentation

All API routes live under `/api` and return JSON responses.

### 🔐 Authentication

| Method | Endpoint             | Description        |
| ------ | -------------------- | ------------------ |
| POST   | `/api/auth/register` | Register new user  |
| POST   | `/api/auth/login`    | Login & return JWT |

**Register**

```json
{ "name": "John Doe", "email": "john@example.com", "password": "password123" }
```

**Login Response**

```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "id": "...", "name": "John Doe", "email": "john@example.com" }
}
```

---

### 👤 Profile

| Method | Endpoint       | Description                     |
| ------ | -------------- | ------------------------------- |
| GET    | `/api/profile` | Fetch user profile              |
| PUT    | `/api/profile` | Update name, email, or password |

**Update**

```json
{ "name": "New Name", "email": "newemail@example.com", "password": "newpassword123" }
```

---

### ✅ Tasks

| Method | Endpoint         | Description                   |
| ------ | ---------------- | ----------------------------- |
| GET    | `/api/tasks`     | List tasks (supports filters) |
| POST   | `/api/tasks`     | Create a new task             |
| PATCH    | `/api/tasks/:id` | Update existing task          |
| DELETE | `/api/tasks/:id` | Delete task                   |

**Filters (GET)**

```
/api/tasks?status=completed&priority=high&q=meeting
```

**Create**

```json
{
  "title": "Design UI mockups",
  "description": "Finish Figma design for dashboard",
  "status": "pending",
  "priority": "high"
}
```

**Authorization Header**

```
Authorization: Bearer <your_jwt_token>
```

---

### 📦 Postman Collection

You can import the Postman collection included at:
`/docs/Frontend-Developer-Task.postman_collection.json`

Set environment variables:

* `baseUrl` → `http://localhost:3000`
* `token` → your JWT token

---
