const express = require('express');
const router = express.Router();

// @route   GET api/weather
// @desc    Get current weather data
// @access  Public
router.get('/', (req, res) => {
  // Temporary mock weather data
  // In a real implementation, this would fetch from a weather API
  res.json({
    location: 'Default Location',
    temperature: 28,
    humidity: 65,
    windSpeed: 12,
    condition: 'Partly Cloudy',
    forecast: [
      { day: 'Today', high: 30, low: 22, condition: 'Partly Cloudy' },
      { day: 'Tomorrow', high: 32, low: 23, condition: 'Sunny' },
      { day: 'Day 3', high: 29, low: 21, condition: 'Scattered Showers' },
      { day: 'Day 4', high: 27, low: 20, condition: 'Rain' },
      { day: 'Day 5', high: 28, low: 21, condition: 'Partly Cloudy' }
    ]
  });
});

// @route   GET api/weather/:location
// @desc    Get weather data for specific location
// @access  Public
router.get('/:location', (req, res) => {
  const location = req.params.location;
  
  // Temporary mock weather data for the requested location
  // In a real implementation, this would fetch from a weather API based on location
  res.json({
    location: location,
    temperature: 28,
    humidity: 65,
    windSpeed: 12,
    condition: 'Partly Cloudy',
    forecast: [
      { day: 'Today', high: 30, low: 22, condition: 'Partly Cloudy' },
      { day: 'Tomorrow', high: 32, low: 23, condition: 'Sunny' },
      { day: 'Day 3', high: 29, low: 21, condition: 'Scattered Showers' },
      { day: 'Day 4', high: 27, low: 20, condition: 'Rain' },
      { day: 'Day 5', high: 28, low: 21, condition: 'Partly Cloudy' }
    ]
  });
});

module.exports = router;