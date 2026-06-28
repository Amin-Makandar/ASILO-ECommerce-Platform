# 🛒 ASILO E-Commerce Platform

A modern **Full-Stack E-Commerce Web Application** built using **React, Spring Boot, Spring Security, JWT Authentication, Hibernate, and MySQL**. The project simulates a real-world online shopping platform with secure authentication, product management, cart and wishlist functionality, checkout workflow, payment simulation, order management, and an admin dashboard.

---

## 🚀 Features

### User Module

* User Registration & Login
* JWT Authentication & Authorization
* Browse Products
* Product Details
* Search & Category Filtering
* Pagination
* Shopping Cart
* Wishlist Management
* Checkout
* Payment Simulation
* Order History
* Order Tracking
* Order Cancellation

### Admin Module

* Dashboard
* Product Management (CRUD)
* Category Management
* Order Management
* Update Order Status

---

## 🛠️ Tech Stack

### Frontend

* React (Vite)
* React Router DOM
* Bootstrap 5
* Axios
* Context API
* Framer Motion
* React Toastify

### Backend

* Spring Boot
* Spring Security
* JWT Authentication
* Spring Data JPA
* Hibernate

### Database

* MySQL

### Tools

* Git
* GitHub
* Postman
* VS Code
* Spring Tool Suite (STS)

---

## 🏗️ Architecture

```text
React Frontend
        │
        ▼
REST APIs (Axios)
        │
        ▼
Spring Boot Controller
        │
        ▼
Service Layer
        │
        ▼
Repository Layer
        │
        ▼
Hibernate / JPA
        │
        ▼
MySQL Database
```

---

## 📂 Project Structure

```text
ASILO
│
├── ASILO-FrontEnd
│     ├── src
│     ├── public
│     ├── package.json
│     └── vite.config.js
│
└── ASILO-BackEnd
      ├── controller
      ├── service
      ├── repository
      ├── entity
      ├── dto
      ├── security
      ├── config
      └── pom.xml
```

---

## 🗄️ Database

Main Tables:

* User
* Category
* Product
* Cart
* CartItem
* Wishlist
* WishlistItem
* Orders
* OrderItem

The database is normalized up to **Third Normal Form (3NF)** to reduce redundancy and maintain data integrity.

---

## 🔐 Security

* JWT Authentication
* Role-Based Authorization
* Spring Security
* Protected Routes
* Secure REST APIs

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Amin-Makandar/ASILO-ECommerce-Platform.git
```

### Frontend

```bash
cd ASILO-FrontEnd
npm install
npm run dev
```

### Backend

```bash
cd ASILO-BackEnd
./mvnw spring-boot:run
```

Configure the MySQL database in:

```text
src/main/resources/application.properties
```

---

## 📌 Current Status

* ✅ Frontend Completed
* ✅ Backend Completed
* ✅ Database Completed
* ✅ Authentication
* ✅ Cart
* ✅ Wishlist
* ✅ Checkout
* ✅ Payment Simulation
* ✅ Orders
* ✅ Admin Dashboard

---

<!-- ## 🚀 Future Enhancements

* Real Razorpay Integration
* Docker
* CI/CD Pipeline
* AWS Deployment
* Kubernetes
* Email Notifications
* Invoice Generation
* Product Reviews & Ratings -->

---

## 👨‍💻 Author

**Amin Mohammadsharif Makandar**

Master of Computer Applications (MCA)

PES Modern College of Engineering, Pune

GitHub: https://github.com/Amin-Makandar

---

⭐ If you found this project useful, consider giving it a star!
