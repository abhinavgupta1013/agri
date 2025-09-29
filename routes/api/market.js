const express = require('express');
const router = express.Router();

// @route   GET api/market
// @desc    Get market prices for all crops
// @access  Public
router.get('/', (req, res) => {
  // Temporary mock market data
  // In a real implementation, this would fetch from a database or external API
  res.json([
    { crop: 'Rice', price: 1800, unit: 'per quintal', trend: 'rising' },
    { crop: 'Wheat', price: 2100, unit: 'per quintal', trend: 'stable' },
    { crop: 'Maize', price: 1500, unit: 'per quintal', trend: 'falling' },
    { crop: 'Cotton', price: 6000, unit: 'per quintal', trend: 'rising' },
    { crop: 'Sugarcane', price: 280, unit: 'per quintal', trend: 'stable' }
  ]);
});

// @route   GET api/market/:crop
// @desc    Get market price for specific crop
// @access  Public
router.get('/:crop', (req, res) => {
  const cropName = req.params.crop.toLowerCase();
  
  // Temporary mock market data
  const marketData = [
    { crop: 'rice', price: 1800, unit: 'per quintal', trend: 'rising' },
    { crop: 'wheat', price: 2100, unit: 'per quintal', trend: 'stable' },
    { crop: 'maize', price: 1500, unit: 'per quintal', trend: 'falling' },
    { crop: 'cotton', price: 6000, unit: 'per quintal', trend: 'rising' },
    { crop: 'sugarcane', price: 280, unit: 'per quintal', trend: 'stable' }
  ];
  
  const cropData = marketData.find(item => item.crop === cropName);
  
  if (!cropData) {
    return res.status(404).json({ msg: 'Crop market data not found' });
  }
  
  res.json(cropData);
});

module.exports = router;