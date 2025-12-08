

# 🗳️ Intervue Polling

### A Full-Stack Real-Time Polling Application Built with React, Node.js & MongoDB

💻 **Live Demo:**
👉 **[https://intervue-polling-tawny.vercel.app/](https://intervue-polling-tawny.vercel.app/)**

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Backend-Node.js-green?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Database-MongoDB-brightgreen?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Build-Vite-orange?style=for-the-badge" />
</p>

Intervue Polling is a full-stack web application that allows users to create polls, vote in real time, and view instant results.
It includes a modular backend powered by **Express + MongoDB**, and a modern frontend built using **React + Vite**.

---

## ✨ Features

### 🌐 **Frontend**

* Create polls with multiple options
* Submit votes instantly
* Real-time results display
* Responsive UI with smooth interactions
* REST API integration

### 🛠️ **Backend**

* RESTful API for polls & voting
* MongoDB models for scalable data storage
* Secure data validation & error handling
* Easy to extend and maintain

---

## 📁 Project Structure

```
intervuePolling/
│
├── Backend/                 # Node.js + Express server
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── config/
│   └── server.js
│
└── frontend/               # React + Vite frontend
    ├── src/
    ├── public/
    ├── package.json
    └── vite.config.js
```

---

## 🚀 Getting Started

### 🔧 Prerequisites

Make sure you have installed:

* **Node.js** (v16+ recommended)
* **npm** or **yarn**
* **MongoDB** (local or cloud via MongoDB Atlas)

---

# ⚙️ Backend Setup

### 1️⃣ Navigate to backend directory

```bash
cd Backend
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Create an `.env` file

```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 4️⃣ Start the server

```bash
npm start
```

Backend runs at:
👉 **[http://localhost:5000](http://localhost:5000)**

---

# 🌐 Frontend Setup

### 1️⃣ Navigate to frontend directory

```bash
cd frontend
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Start the development server

```bash
npm run dev
```

Frontend runs at:
👉 **[http://localhost:5173](http://localhost:5173)**

---

## 🔗 API Overview

### **Polls API**

| Method   | Endpoint              | Description       |
| -------- | --------------------- | ----------------- |
| **POST** | `/api/polls`          | Create a new poll |
| **GET**  | `/api/polls`          | Fetch all polls   |
| **GET**  | `/api/polls/:id`      | Fetch poll by ID  |
| **POST** | `/api/polls/:id/vote` | Submit a vote     |

---

## 📦 Scripts

### Backend

```bash
npm start
npm run dev
```

### Frontend

```bash
npm run dev
npm run build
```

---

## 🧑‍💻 Development & Contribution

Contributions are welcome!
If you'd like to improve the UI, optimize APIs, or add features:

1. Fork the repository
2. Create a feature branch
3. Submit a pull request

---

## 📜 License

This project is licensed under the **MIT License**, allowing open use and modification.

---

## ⭐ Support

If this project helped you, consider giving it a **star** ⭐ on GitHub!

---


