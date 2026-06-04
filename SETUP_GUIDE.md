# 🚛 MMROADWAYS Call Log – Setup Guide (MongoDB)

## Tech Stack
- **Frontend**: HTML + CSS + Vanilla JS
- **Backend**: Node.js + Express.js
- **Real-time**: Socket.io
- **Database**: MongoDB (Mongoose)

---

## 📁 Project Structure

```
mmroadways/
├── db/
│   ├── CallLog.js       ← Mongoose model/schema
│   └── seed.js          ← Insert sample data
├── public/
│   └── index.html       ← Frontend (HTML + CSS + JS)
├── routes/
│   └── calllog.js       ← REST API (CRUD)
├── .env                 ← MongoDB URI config
├── package.json
└── server.js            ← Express + Socket.io server
```

---

## STEP 1 – Install Prerequisites

### A. Node.js
Download: https://nodejs.org (LTS recommended)
```bash
node -v    # v18+
npm -v     # 9+
```

### B. MongoDB Community Server
Download: https://www.mongodb.com/try/download/community

During install, check ✅ "Install MongoDB as a Service" — it will auto-start.

Or install MongoDB Compass (GUI) from the same page.

---

## STEP 2 – Open in VS Code

1. Copy `mmroadways` folder to your PC (e.g. `C:\Projects\mmroadways`)
2. Open VS Code → **File → Open Folder** → select `mmroadways`
3. Open Terminal: `` Ctrl+` ``

---

## STEP 3 – Configure .env

Open `.env` and set your MongoDB URI:

```env
# Local MongoDB (default — no changes needed if MongoDB is installed locally)
MONGO_URI=mongodb://localhost:27017/mmroadways

# MongoDB Atlas (cloud) — replace with your connection string:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mmroadways

PORT=3000
```

---

## STEP 4 – Install Dependencies

```bash
npm install
```

This installs: express, socket.io, mongoose, cors, dotenv, nodemon

---

## STEP 5 – Insert Sample Data (Optional)

```bash
node db/seed.js
```

Output:
```
✅ Connected to MongoDB
✅ Inserted 10 sample records
```

---

## STEP 6 – Start the Server

```bash
# Development (auto-restart on save):
npm run dev

# Production:
npm start
```

You should see:
```
🚛 MMROADWAYS Call Log Server running:
   http://localhost:3000
   MongoDB + Socket.io enabled ✅

✅ MongoDB connected: mongodb://localhost:27017/mmroadways
```

---

## STEP 7 – Open Browser

```
http://localhost:3000
```

---

## 🌐 API Endpoints

| Method | Endpoint              | Description               |
|--------|-----------------------|---------------------------|
| GET    | `/api/calllogs`       | List logs (with filters)  |
| POST   | `/api/calllogs`       | Add new call log          |
| PUT    | `/api/calllogs/:id`   | Update a call log         |
| DELETE | `/api/calllogs/:id`   | Delete a call log         |
| GET    | `/api/health`         | Server + DB health check  |

### GET Query Parameters:
```
/api/calllogs?from=2025-05-18&to=2025-05-24&driver=Ramesh Kumar&search=TN37&page=1&limit=10
```

---

## 🔴 Socket.io Events

| Event             | Description                          |
|-------------------|--------------------------------------|
| `calllog:new`     | Broadcast when new entry is added    |
| `calllog:update`  | Broadcast when entry is edited       |
| `calllog:delete`  | Broadcast when entry is deleted      |

Open 2 browser tabs — changes in one appear live in the other!

---

## ☁️ MongoDB Atlas (Free Cloud DB)

1. Go to https://cloud.mongodb.com
2. Create free account → Create free cluster (M0)
3. Add DB user (username + password)
4. Whitelist IP → Add `0.0.0.0/0` for development
5. Click "Connect" → "Drivers" → copy connection string
6. Paste in `.env`:
   ```
   MONGO_URI=mongodb+srv://youruser:yourpass@cluster0.xxxxx.mongodb.net/mmroadways
   ```

---

## 🐛 Troubleshooting

### "MongoDB connection failed"
- Make sure MongoDB service is running:
  - **Windows**: Search "Services" → find "MongoDB" → Start
  - **Mac/Linux**: `brew services start mongodb-community`
- Or use MongoDB Atlas (cloud) instead

### "Port 3000 already in use"
- Change `PORT=3001` in `.env`

### "Module not found"
- Run `npm install` again

### No data in table
- Run `node db/seed.js` to insert sample data

---

## 🚀 VS Code Recommended Extensions

Install from Extensions panel (Ctrl+Shift+X):
- **MongoDB for VS Code** – Browse your MongoDB data directly
- **Thunder Client** – Test API endpoints
- **ESLint** – Code linting
- **Prettier** – Auto formatting
- **nodemon** awareness via **Node.js extension pack**

---

## 📦 Deploy to Production

```bash
# Install PM2
npm install -g pm2

# Start app
pm2 start server.js --name mmroadways
pm2 save
pm2 startup
```

Use **MongoDB Atlas** for cloud database (free tier available).

---

Happy Tracking! 🚛
