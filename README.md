# WorkFlowX – Smart Task & Employee Management System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-blue)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20-green)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.0-green)](https://mongodb.com/)

## 📌 Project Overview

**WorkFlowX** is a production-ready full-stack web application designed for IT companies to streamline task management, employee tracking, and productivity monitoring.

### 🎯 Business Use Case

Modern IT companies face challenges in:

- Task assignment & deadline tracking
- Real-time employee performance monitoring
- Productivity analytics & reporting
- Role-based access control

WorkFlowX solves these with an intuitive dashboard, role-based panels, and comprehensive analytics.

## ✨ Key Features

### 👨‍💼 **Admin Panel**

- ✅ Create, assign & manage tasks
- ✅ Set deadlines & priorities
- ✅ Track employee performance
- ✅ Real-time analytics dashboard (charts)
- ✅ Productivity reports

### 👨‍💻 **Employee Panel**

- ✅ View assigned tasks
- ✅ Update task status (Pending → In Progress → Done)
- ✅ Submit work updates
- ✅ Deadline notifications

### 📊 **Dashboard**

- 📈 Progress charts (Recharts)
- 📊 Productivity metrics
- ⏰ Deadline alerts
- 🔍 Search & filter tasks

### 🔐 **Security & UX**

- JWT Authentication
- Role-based access (Admin/Employee)
- Dark/Light mode toggle
- Fully responsive design
- Offline support (production build)

### 🔔 **Bonus Features**

- Activity logging
- Task search/filter
- Export reports (CSV/JSON)

## 🛠️ Tech Stack

| Layer        | Technology                                |
| ------------ | ----------------------------------------- |
| **Frontend** | React 18 + Vite + Tailwind CSS + Recharts |
| **Backend**  | Node.js + Express.js + MongoDB            |
| **Database** | MongoDB Atlas                             |
| **Auth**     | JWT + bcrypt                              |
| **Charts**   | Recharts                                  |
| **State**    | React Context                             |
| **Routing**  | React Router DOM                          |
| **Icons**    | Lucide React                              |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (free tier)
- npm/yarn

### 1. Clone & Install

```bash
git clone <repo-url>
cd \"WorkFlowX – Smart Task & Employee Management System\"
```

**Backend:**

```bash
cd server
npm install
cp .env.example .env  # Add MONGO_URI, JWT_SECRET
npm run dev
```

**Frontend:**

```bash
cd ../client
npm install
npm run dev
```

### 2. Production Build (Offline UI)

```bash
cd client
npm run build
# Open dist/index.html directly in browser ✅
```

### Environment Variables

Copy `server/.env.example` to `server/.env` and fill:

```
MONGO_URI=your_mongodb_atlas_connection_string  # MongoDB Atlas free
JWT_SECRET=your_super_secret_key_here_min_32_chars
PORT=5000
NODE_ENV=development
```

## 📁 Project Structure

```
WorkFlowX/
├── client/                 # React + Vite + Tailwind
│   ├── dist/              # Production build (offline ready)
│   ├── src/
│   └── vite.config.js
├── server/                # Node + Express + MongoDB
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   └── server.js
├── README.md
├── TODO.md
└── .gitignore
```

## 🎮 Demo Usage

1. **Admin**: Create account → Assign tasks to employees
2. **Employee**: Login → Update task status → View progress
3. **Dashboard**: Monitor productivity in real-time
4. **Offline**: Open `client/dist/index.html` → Full UI with mock data

## 📈 Screenshots

_(Add screenshots after completion)_

## 🔧 Setup for Production

1. Deploy backend to Render/Vercel/Heroku
2. Deploy frontend static build to Netlify/Vercel
3. Use MongoDB Atlas for database
4. Set environment variables

## 🤝 Contributing

1. Fork the repo
2. Create feature branch
3. Submit PR

## 📄 License

MIT License - Free to use & modify.

## 👑 Credits

**Developed by Jayaditya Malviya**

_Follow for more open-source projects_ 🚀
