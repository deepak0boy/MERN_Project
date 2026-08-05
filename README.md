# 🛒 MERN E-Commerce Store

A full-stack E-Commerce web application built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js). The application provides a complete online shopping experience with secure authentication, product management, shopping cart, and order processing.

## 🚀 Features

### 👤 User Features
- User Registration & Login
- Secure JWT Authentication
- Browse Products
- Product Search
- Product Categories
- Product Details Page
- Add to Cart
- Update Cart Quantity
- Remove Items from Cart
- Checkout Process
- Order Placement
- Order History
- User Profile Management

### 🔑 Admin Features
- Admin Dashboard
- Add Products
- Update Products
- Delete Products
- Category Management
- User Management
- Order Management

---

## 🛠 Tech Stack

### Frontend
- React.js
- Redux Toolkit
- React Router
- Axios
- HTML5
- CSS3
- Bootstrap

### Backend
- Node.js
- Express.js
- JWT Authentication
- bcrypt.js

### Database
- MongoDB
- Mongoose

---

## 🏗 Project Architecture

```
React Frontend
        │
        ▼
HTTP Requests
        │
        ▼
 Express.js REST APIs
        │
        ▼
Business Logic (Controllers)
        │
        ▼
MongoDB Database
```

---

## 📂 Folder Structure

```
MERN_Project/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
│
└── README.md
```

---

## 🔐 Authentication Flow

1. User registers an account.
2. Password is encrypted using **bcrypt**.
3. User logs in with email and password.
4. Backend verifies credentials.
5. JWT token is generated.
6. Frontend stores the token.
7. Protected APIs are accessed using the JWT token.

---

## 📡 REST APIs

### User APIs

```
POST   /api/users/register
POST   /api/users/login
GET    /api/users/profile
PUT    /api/users/profile
```

### Product APIs

```
GET    /api/products
GET    /api/products/:id
POST   /api/products
PUT    /api/products/:id
DELETE /api/products/:id
```

### Order APIs

```
POST   /api/orders
GET    /api/orders
GET    /api/orders/:id
PUT    /api/orders/:id/pay
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/deepak0boy/MERN_Project.git
```

### Backend Setup

```bash
cd backend
npm install
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

---

## 🔑 Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

NODE_ENV=development
```

---


## 📈 Future Improvements

- Payment Gateway Integration (Stripe/Razorpay)
- Product Reviews & Ratings
- Wishlist
- Coupon System
- Email Notifications
- Order Tracking
- Image Upload using Cloudinary
- Product Search Filters
- Inventory Management

---

## 👨‍💻 Author

**Deepak Patidar**

GitHub: https://github.com/deepak0boy

---

## ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.
