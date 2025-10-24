const express = require('express');
const cors = require('cors');
require('dotenv').config();

const sequelize = require('./config/database');
const { syncDb } = require('./models');

// Import route files
const authRoutes = require('./routes/authRoutes');
const menuRoutes = require('./routes/menuRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection and Model Synchronization
const connectAndSyncDb = async () => {
  try {
    await sequelize.authenticate();
    console.log('PostgreSQL connection has been established successfully.');
    await syncDb(); // Syncs all models
  } catch (error) {
    console.error('Unable to connect to the database or sync models:', error);
  }
};
connectAndSyncDb();

// API Routes
app.get('/', (req, res) => {
  res.send('Welcome to the Hometown Heros API!');
});

// Register routes
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/orders', orderRoutes);

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
