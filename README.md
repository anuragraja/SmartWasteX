# SmartWasteX – AI-Based Smart Waste Management System

A full-stack **Next.js (App Router)** smart city web application for real-time waste monitoring, AI-powered bin/complaint analysis, worker task tracking, KYC verification, and recycling marketplace management—built to deploy directly on **Vercel** with a single codebase.

## 🌟 Features
- **Role-Based Authentication & Face ID**: Admin, Society Head, Worker, Public Citizen, and Recycler roles with JWT auth and browser-based face recognition (`face-api.js`).
- **KYC Verification**: Worker and Society Head document/photo verification workflow managed by Admin.
- **Smart Dashboard**: Role-specific dashboards with real-time stats and analytics charts (`recharts`).
- **AI-Powered Waste & Complaint Analysis**: Upload waste/bin images for automated fill-level, priority, overflow, and pollution-score analysis (via Anthropic Claude API, with automatic fallback if no API key is set).
- **Interactive Pollution Heatmap**: Geospatial waste density map using `react-leaflet`.
- **Society & Citizen Leaderboard**: Cleanliness rankings for areas and EcoPoints leaderboard for citizens.
- **Worker Tracking & Task Management**: Auto-assignment of complaints, task acceptance/ETA, completion tracking, and worker history.
- **Recycle Marketplace**: Citizens/Societies can request recyclable pickups; Recyclers can manage pricing, schedules, and EcoPoints rewards.

## 🛠️ Tech Stack
- **Framework**: Next.js 15 (App Router — Frontend Pages + Serverless API Route Handlers)
- **UI & Styling**: React 19, Tailwind CSS, Lucide React, React Hot Toast
- **Maps & Charts**: React Leaflet, Recharts
- **Biometrics**: `face-api.js` (models served from `public/models`)
- **Database & Auth**: MongoDB + Mongoose, JSON Web Token (`jsonwebtoken`), `bcryptjs`
- **Storage & AI**: Cloudinary (optional, falls back to base64 data URIs), Anthropic Claude API (optional, falls back to default analysis)

## 📂 Folder Structure

```text
SmartWasteX/
├── public/
│   ├── models/              # face-api.js pre-trained models
│   └── favicon.svg
├── src/
│   ├── app/
│   │   ├── (dashboard)/     # Protected dashboard routes (dashboard, heatmap, upload, etc.)
│   │   ├── api/             # Next.js Serverless API Route Handlers
│   │   │   ├── admin/
│   │   │   ├── analytics/
│   │   │   ├── auth/
│   │   │   ├── complaints/
│   │   │   ├── kyc/
│   │   │   ├── notifications/
│   │   │   ├── recycle/
│   │   │   ├── tasks/
│   │   │   ├── waste/
│   │   │   └── worker/
│   │   ├── login/
│   │   ├── register/
│   │   ├── globals.css
│   │   ├── layout.jsx
│   │   └── page.jsx         # Landing page
│   ├── components/          # Reusable UI components (Sidebar, Topbar, FaceAuth, ProtectedRoute, etc.)
│   ├── config/              # Axios API client (src/config/api.js)
│   ├── context/             # AuthContext
│   ├── layouts/             # Dashboard Layout wrapper
│   ├── lib/                 # DB connection, JWT auth helpers, upload & AI services
│   └── models/              # Mongoose Schemas
├── .env.example
├── jsconfig.json
├── next.config.mjs
├── package.json
├── postcss.config.js
└── tailwind.config.js
```

## 🚀 Local Setup

### Prerequisites
- Node.js 20+ installed
- MongoDB (local instance or MongoDB Atlas URI)

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your values:
```env
MONGO_URI=mongodb://127.0.0.1:27017/smartwaste
JWT_SECRET=your_secret_key_here
```
Optional variables:
```env
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
ANTHROPIC_API_KEY=
```

### 3. Run Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### 4. Production Build
```bash
npm run build
npm start
```

## ☁️ Deploying to Vercel
1. Import the repository into **Vercel** with **Framework Preset** set to **Next.js** and **Root Directory** left empty.
2. Add `MONGO_URI` and `JWT_SECRET` (and optional Cloudinary / Anthropic keys) in **Project Settings → Environment Variables**.
3. Deploy.
