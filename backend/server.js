const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Import your route file
const adminRoutes = require('./routes/adminRoutes'); 

dotenv.config();
const app = express();
app.use(cors({ origin: "*" }));

app.use(express.json());

app.use('/uploads', express.static('uploads'));

// Home Route


// DB Status Route
app.get('/db-status', (req, res) => {
  const status = mongoose.connection.readyState;
  const statusMap = { 0: "Disconnected", 1: "Connected", 2: "Connecting", 3: "Disconnecting" };
  res.json({ status: statusMap[status], database: mongoose.connection.name });
});

// ACTIVATE ROUTES
app.use('/api/admin', adminRoutes); 
app.get('/', (req, res) => {
  res.send('<h1>Welcome to Smart Village Governance API</h1>');
});

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ DB Connected"))
  .catch(err => console.error("❌ DB Error:", err));

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});