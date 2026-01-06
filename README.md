# Modifix - Full-Stack E-commerce Solution

Modifix is a comprehensive full-stack e-commerce platform built using the MERN (MongoDB, Express, React, Node.js) stack. It features a dedicated customer storefront, a powerful admin dashboard, and a robust RESTful API.

---

## 🚀 Project Overview

The project is structured into three main components:
- **`backend`**: Node.js/Express API with MongoDB integration.
- **`frontend`**: React-based customer-facing storefront.
- **`admin-app`**: React-based administrative dashboard for managing products, users, and orders.

---

## ✨ Core Features

### 👤 Customer Storefront
- **User Authentication**: Secure Registration and Login using JWT.
- **Product Discovery**: Browse products with detailed views.
- **Shopping Cart**: Add/remove items, manage quantities.
- **Order Management**: Place orders and view order history.
- **Responsive UI**: Built with Framer Motion for smooth animations and Lucide for icons.

### 🛠️ Admin Dashboard
- **Insights**: General dashboard for business metrics.
- **Inventory Management**: Full CRUD operations for products.
- **User Management**: Monitor and manage registered customers.
- **Order Tracking**: View and manage customer orders.
- **Professional UI**: Built with React Bootstrap for a mechanical, high-density aesthetic.

---

## 🛠️ Technology Stack

| Layer | Technologies |
| :-- | :-- |
| **Backend** | Node.js, Express, MongoDB (Mongoose), JWT, BcryptJS, Joi (Validation) |
| **Frontend** | React (Vite), Redux Toolkit, Framer Motion, Lucide React, Axios |
| **Admin Panel** | React (Vite), Redux Toolkit, React Bootstrap, Bootstrap, React Toastify |
| **Dev Tools** | Nodemon, ESLint, Git |

---

## 📂 Project Structure

```text
modifix_new/
├── backend/            # Express API Server
│   ├── src/
│   │   ├── config/     # DB & App configurations
│   │   ├── controllers/# Route logic
│   │   ├── models/     # Mongoose schemas
│   │   ├── routes/     # API endpoints
│   │   └── middleware/ # Custom middleware (Auth, Error handling)
│   └── app.js          # Entry point
├── frontend/           # Customer Storefront (React)
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # View components
│   │   └── store.js    # Redux state management
├── admin-app/          # Admin Dashboard (React)
│   └── src/
│       ├── views/      # Admin pages
│       └── app/        # Redux store config
└── README.md           # Documentation
```

---

## ⚙️ Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)

### Installation

1.  **Clone the repository**
2.  **Install dependencies** (run in each directory):
    ```bash
    # Backend
    cd backend && npm install
    
    # Frontend
    cd ../frontend && npm install
    
    # Admin App
    cd ../admin-app && npm install
    ```

3.  **Environment Setup**:
    - Create a `.env` file in `backend/` based on `.env.example`.
    - Create a `.env` file in `frontend/` (VITE_API_BASE_URL).
    - Create a `.env` file in `admin-app/` (VITE_API_URL).

### Running Locally

- **Start Backend**: `cd backend && npm run dev` (Runs on port 8000 by default)
- **Start Frontend**: `cd frontend && npm run dev`
- **Start Admin App**: `cd admin-app && npm run dev`

---

## 📄 Scripts

| Folder | Command | Description |
| :-- | :-- | :-- |
| `backend` | `npm start` | Run server with Node |
| `backend` | `npm run dev` | Run server with Nodemon |
| `frontend` | `npm run dev` | Run Vite dev server |
| `admin-app`| `npm run dev` | Run Vite dev server |
| `*/` | `npm run build`| Create production build |