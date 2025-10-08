# 🧑‍💼 Job Portal Backend (Full-Stack Project)

This is the backend server for a full-stack **Job Portal** application built using **Node.js**, **TypeScript**, **Express**, **PostgreSQL**, and **Zod** for validation. This backend is designed to support different user roles like `Admin`, `Employer`, and `Candidate`.

> 📢 This project is currently under active development.

---

## 📌 Tech Stack

- **Node.js** with **Express**
- **TypeScript**
- **PostgreSQL** (via `pg` package)
- **Zod** (for validation)
- **JWT** (for access/refresh tokens)
- **Multer** (for resume upload)
- **Nodemailer** (for sending emails)

---

## 🧠 Folder Structure
src/
├── adapters/
│ └── postgres/
│ └── postgres.adapter.ts ← DB connection
│
├── modules/
│ └── auth/
│ ├── controller/
│ │ ├── register.controller.ts
│ │ ├── login.controller.ts
│ │ └── auth.controller.ts
│ ├── dto/
│ │ └── auth.zod.ts
│ └── routes/
│ └── auth.routes.ts
│
├── middleware/
│ ├── auth.middleware.ts
│ └── (more to be added)
│
├── utils/
│ └── jwt.ts
│
├── app.ts ← express app, middlewares, routes
├── index.ts ← db connect & app.listen()
└── .env
# Job_portal_Beckend
