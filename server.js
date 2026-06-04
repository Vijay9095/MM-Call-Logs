// server.js – MMROADWAYS Call Log (MongoDB + Socket.io)
require('dotenv').config();
const express    = require('express');
const http       = require('http');
const { Server } = require('socket.io');
const cors       = require('cors');
const path       = require('path');
const mongoose   = require('mongoose');

const app    = express();
const server = http.createServer(app);
const io     = new Server(server, {
  cors: { origin: '*', methods: ['GET', 'POST', 'PUT', 'DELETE'] }
});

const PORT     = process.env.PORT     || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/mmroadways';

// ── Connect to MongoDB ─────────────────────────────────────
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB connected:', MONGO_URI))
  .catch(err => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });

// ── Middleware ─────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Attach io to every request so routes can emit events
app.use((req, res, next) => { req.io = io; next(); });

// ── API Routes ─────────────────────────────────────────────
const calllogRoutes = require('./routes/calllog');
app.use('/api/calllogs', calllogRoutes);

// ── Health Check ───────────────────────────────────────────
app.get('/api/health', (req, res) => {
  const state = mongoose.connection.readyState;
  const states = { 0: 'disconnected', 1: 'connected', 2: 'connecting', 3: 'disconnecting' };
  res.json({ status: 'ok', db: states[state] || 'unknown', timestamp: new Date() });
});

// ── Socket.io ──────────────────────────────────────────────
io.on('connection', (socket) => {
  console.log(`🔌 Client connected: ${socket.id}`);
  socket.on('disconnect', () => console.log(`🔌 Client disconnected: ${socket.id}`));
});

// ── Serve Frontend ─────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Start ──────────────────────────────────────────────────
server.listen(PORT, () => {
  console.log(`\n🚛 MMROADWAYS Call Log Server running:`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`   MongoDB + Socket.io enabled ✅\n`);
});
