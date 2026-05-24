# 🛒 Role-Based eCommerce Admin Dashboard

Built with **AdminJS**, **Sequelize**, **PostgreSQL**, **Express**, and **JWT Authentication**.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL running locally

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd ecommerce-admin
npm install
```

### 2. Configure Environment
```bash
cp .env.example .env
```
Edit `.env` with your database credentials:
```env
PORT=3000
DATABASE_URL=postgres://YOUR_USER:YOUR_PASSWORD@localhost:5432/ecommerce_admin
JWT_SECRET=your_super_secret_jwt_key
SESSION_SECRET=your_super_secret_session_key
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
```

### 3. Create Database
```bash
psql -U postgres -c "CREATE DATABASE ecommerce_admin;"
```

### 4. Seed Database
```bash
npm run seed
```

### 5. Start Server
```bash
npm start
# or for development with auto-reload:
npm run dev
```

Visit: **http://localhost:3000/admin**

---

## 🔐 Default Credentials

| Role  | Email               | Password  |
|-------|---------------------|-----------|
| Admin | admin@example.com   | admin123  |
| User  | john@example.com    | user123   |

---

## 📋 Features

### Authentication
- `/api/login` — JWT-based login endpoint
- `/api/me` — Get current user info (requires Bearer token)
- AdminJS panel uses session-based auth

### Role-Based Access Control (RBAC)

| Resource     | Admin        | Regular User         |
|--------------|--------------|----------------------|
| Users        | Full access  | ❌ Hidden            |
| Settings     | Full access  | ❌ Hidden            |
| Products     | Full CRUD    | Read only            |
| Categories   | Full CRUD    | Read only            |
| Orders       | All orders   | Own orders only      |
| OrderItems   | Full access  | View only            |

### Dashboard (Admin)
- Total Users, Orders, Revenue, Products
- Orders by status breakdown
- Recent orders table

---

## 🗄️ Database Schema

```
User          → has many Orders
Category      → has many Products
Product       → belongs to Category, has many OrderItems
Order         → belongs to User, has many OrderItems
OrderItem     → belongs to Order, belongs to Product
Setting       → key/value config store
```

---

## 🌿 Git Branch Strategy

```
main          → production-ready code
develop       → integration branch
feature/*     → new features (e.g. feature/rbac, feature/dashboard)
fix/*         → bug fixes
```

---

## 📡 API Endpoints

```
POST /api/login     Body: { email, password }  → Returns JWT token
GET  /api/me        Header: Authorization: Bearer <token>
GET  /health        Server health check
GET  /admin         AdminJS panel (session auth)
```
