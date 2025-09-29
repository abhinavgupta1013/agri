const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
const ejs = require('ejs');
require('dotenv').config();

// Initialize Express app
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Set up EJS as view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// MongoDB Connection
const connectDB = async () => {
  try {
    // Replace with your MongoDB connection string in production
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/agrisphere', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected...');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
};

// Connect to MongoDB
connectDB();

// Define API Routes
app.use('/api/users', require('./routes/api/users'));
app.use('/api/auth', require('./routes/api/auth'));
app.use('/api/crops', require('./routes/api/crops'));
app.use('/api/weather', require('./routes/api/weather'));
app.use('/api/market', require('./routes/api/market'));

// Root route
app.get('/', (req, res) => {
  res.render('index', { 
    title: 'AgriSphere - Revolutionizing Agriculture with Technology',
    endpoints: {
      users: '/api/users',
      auth: '/api/auth',
      crops: '/api/crops',
      weather: '/api/weather',
      market: '/api/market'
    }
  });
});

// Dashboard Weather route
app.get('/dashboard-weather', (req, res) => {
  res.render('dashboard-weather', { 
    title: 'Weather Dashboard - AgriSphere',
    location: 'Loading...', // Changed to indicate data will be loaded dynamically
    user: req.user || null,
    currentWeather: null, // Set to null as we'll load this dynamically
    airQuality: {
      label: 'Good',
      score: '42',
      angle: '20deg',
      pm25: '8',
      pm10: '16',
      no2: '14',
      o3: '22'
    },
    soil: {
      moisture: '24%',
      temp: '21°C',
      uvIndex: '5'
    },
    openWeatherApiKey: process.env.OPENWEATHER_API_KEY || ''
  });
});

// Market Prices route
app.get('/market-prices', (req, res) => {
  res.render('market-prices', { 
    title: 'Market Prices - AgriSphere',
    user: req.user || null
  });
});

// Crop Advisory route
app.get('/crop-advisory', (req, res) => {
  res.render('crop-advisory', { 
    title: 'Crop Advisory - AgriSphere',
    user: req.user || null
  });
});

// Crop Soil route
app.get('/crop-soil', (req, res) => {
  res.render('crop-soil', { 
    title: 'Soil Health - AgriSphere',
    user: req.user || null
  });
});

// AI Advisory route
app.get('/ai-advisory', (req, res) => {
  res.render('ai-advisory', { 
    title: 'AI Advisory - AgriSphere',
    user: req.user || null
  });
});

// Serve static assets in production
if (process.env.NODE_ENV === 'production') {
  // Set static folder
  app.use(express.static('client/build'));

  app.get('*', (req, res) => {
    res.sendFile(path.resolve(__dirname, 'client', 'build', 'index.html'));
  });
}

// Define PORT
const PORT = process.env.PORT || 5000;

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));