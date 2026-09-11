# InsureAI 🛡️🤖

> **An AI-Powered Smart Insurance & Policy Management Platform**

[![React](https://img.shields.io/badge/Frontend-React%2019%20%2B%20TypeScript-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Build%20Tool-Vite-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?style=for-the-badge&logo=nodedotjs)](https://nodejs.org/)
[![Oracle DB](https://img.shields.io/badge/Database-Oracle%20Database-F80000?style=for-the-badge&logo=oracle)](https://www.oracle.com/database/)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

---

## 📌 Table of Contents
- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Repository Structure](#-repository-structure)
- [Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Configuration](#1-backend-setup)
  - [Frontend Configuration](#2-frontend-setup)
- [API Endpoints](#-api-endpoints)
- [License & Author](#-license--author)

---

## 📖 Overview

**InsureAI** is an intelligent insurance management and advisor platform designed to simplify policy discovery, insurance claim assistance, and expert consultation scheduling. Powered by a modern **React 19 + TypeScript** frontend, an **Express.js API**, and an **Oracle Relational Database**, InsureAI allows users to explore customized health, life, vehicle, and property insurance plans while seamlessly booking real-time consultations with verified insurance advisors.

---

## ✨ Key Features

### 🔐 1. Secure Authentication & Role Management
- **BCrypt Encryption**: Password security with salted hashes.
- **Role-Based Access Control (RBAC)**: Distinct permissions for `User`, `Agent`, and `Admin`.
- **JWT Authorization**: Session management across frontend and backend.

### 📋 2. Dynamic Insurance Plan Catalog
- Interactive browsing of Health, Term Life, Vehicle, and Property insurance policies.
- Detailed coverage breakdown, premium calculators, and claim ratios.
- Smart recommendation Engine tailored to user demographic profiles.

### 📅 3. Smart Advisor Appointment Booking
- **Real-Time Slot Availability**: Live check for insurance agents' schedule slots (`/api/availability`).
- **Seamless Scheduling**: Instant appointment booking (`/api/appointments`) with confirmation notifications.

### 🛠️ 4. Admin Management Dashboard
- Monitor user sign-ups, verification status (`is_verified`), and profile updates.
- Oversee appointment schedules and platform metrics.
- Administrative user lifecycle management (verify, update, or remove users).

---

## 🛠️ Tech Stack

| Domain | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React 19, TypeScript, Vite | High-performance user interface & state management |
| **Styling & UI** | Tailwind CSS, Lucide React Icons | Modern responsive design & interactive icon set |
| **Routing** | React Router v7 | Client-side page navigation |
| **Backend API** | Node.js, Express.js | RESTful microservice handling business logic |
| **Database** | Oracle Database (`oracledb`) | Relational enterprise database storage |
| **Security** | BCrypt.js, CORS, Dotenv | Credential hashing, cross-origin security, env isolation |

---

## 🏗️ System Architecture

```text
  +-------------------------------------------------------------+
  |                   React 19 + TypeScript UI                  |
  |             (Vite + Tailwind CSS + Lucide Icons)            |
  +------------------------------+------------------------------+
                                 |
                                 | REST API Requests (JSON)
                                 v
  +-------------------------------------------------------------+
  |                    Express.js Backend API                   |
  |  - Auth Routes (/api/auth)                                  |
  |  - Plans Routes (/api/plans)                                |
  |  - Availability Routes (/api/availability)                 |
  |  - Appointment Routes (/api/appointments)                   |
  |  - Admin Dashboard (/api/admin)                             |
  +------------------------------+------------------------------+
                                 |
                                 | node-oracledb connection
                                 v
  +-------------------------------------------------------------+
  |                       Oracle Database                       |
  |        [Users] <-- [Appointments] --> [Availability]        |
  |                       [InsurancePlans]                      |
  +-------------------------------------------------------------+
```

---

## 📁 Repository Structure

```text
InsureAI/
├── insure-ai/
│   ├── public/                     # Static assets and favicon
│   ├── server/                     # Express Backend Microservice
│   │   ├── config/                 # Oracle DB setup & connection pools
│   │   ├── routes/                 # Express API routes
│   │   │   ├── auth.js             # Register, Login, Token generation
│   │   │   ├── plans.js            # Insurance policies catalog
│   │   │   ├── availability.js     # Agent calendar availability
│   │   │   └── appointments.js     # Booking & consultation management
│   │   ├── db.js                   # Oracle DB execution helper
│   │   ├── index.js                # Express app initialization
│   │   └── package.json            # Backend node dependencies
│   ├── src/                        # React Frontend Source
│   │   ├── components/             # Reusable UI Components
│   │   ├── pages/                  # Route Pages (Dashboard, Plans, Booking)
│   │   ├── App.tsx                 # Main application routes layout
│   │   └── main.tsx                # React entry point
│   ├── index.html                  # Main HTML template
│   ├── package.json                # Frontend dependencies
│   ├── tailwind.config.js          # Tailwind CSS styling config
│   ├── tsconfig.json               # TypeScript configuration
│   └── vite.config.ts              # Vite bundle builder config
└── LICENSE                         # MIT Open Source License
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have the following installed on your local system:
- **Node.js**: `v18.x` or higher
- **npm**: `v9.x` or higher
- **Oracle Database**: Local instance, XE, or Oracle Cloud Autonomous Database

---

### 1. Backend Setup

1. Open a terminal and navigate to the backend server directory:
   ```bash
   cd insure-ai/server
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file inside the `insure-ai/server` folder:
   ```env
   PORT=5000
   ORACLE_USER=your_oracle_username
   ORACLE_PASSWORD=your_oracle_password
   ORACLE_CONNECT_STRING=localhost:1521/XEPDB1
   JWT_SECRET=your_super_secret_key
   ```

4. Start the backend development server:
   ```bash
   npm run dev
   ```
   > Server will start on `http://localhost:5000`

---

### 2. Frontend Setup

1. Open a new terminal tab and navigate to the root frontend directory:
   ```bash
   cd insure-ai
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Launch the Vite development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to:
   ```text
   http://localhost:5173
   ```

---

## 📡 API Endpoints

| Category | Endpoint | Method | Description |
| :--- | :--- | :--- | :--- |
| **Auth** | `/api/auth/register` | `POST` | User registration |
| **Auth** | `/api/auth/login` | `POST` | User login & token generation |
| **Plans** | `/api/plans` | `GET` | Fetch insurance policy catalog |
| **Availability** | `/api/availability` | `GET` | Retrieve agent available time slots |
| **Appointments**| `/api/appointments` | `POST` | Book a consultation session |
| **Admin** | `/api/admin/users` | `GET` | List all registered platform users |
| **Admin** | `/api/admin/users/:id` | `DELETE` | Delete user record |

---

## 📄 License & Author

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

Developed with ❤️ by **[Teja Vardhan](https://github.com/Teja-vardhan67)**.
