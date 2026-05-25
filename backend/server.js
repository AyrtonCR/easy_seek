const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Parses incoming JSON requests

// Database Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Sample Health-Check Route
app.get('/api/health', (req, res) => {
  res.json({ status: 'Backend is up and running!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is flying on port ${PORT}`);
});