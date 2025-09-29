const express = require('express');
const router = express.Router();

// @route   GET api/crops
// @desc    Get all crops
// @access  Public
router.get('/', (req, res) => {
  // Temporary response until Crop model is created
  res.json([
    { id: 1, name: 'Rice', season: 'Kharif', waterRequirement: 'High' },
    { id: 2, name: 'Wheat', season: 'Rabi', waterRequirement: 'Medium' },
    { id: 3, name: 'Maize', season: 'Kharif', waterRequirement: 'Medium' },
    { id: 4, name: 'Cotton', season: 'Kharif', waterRequirement: 'Medium' },
    { id: 5, name: 'Sugarcane', season: 'Year-round', waterRequirement: 'High' }
  ]);
});

// @route   GET api/crops/:id
// @desc    Get crop by ID
// @access  Public
router.get('/:id', (req, res) => {
  // Temporary response until Crop model is created
  const cropId = parseInt(req.params.id);
  const crops = [
    { id: 1, name: 'Rice', season: 'Kharif', waterRequirement: 'High' },
    { id: 2, name: 'Wheat', season: 'Rabi', waterRequirement: 'Medium' },
    { id: 3, name: 'Maize', season: 'Kharif', waterRequirement: 'Medium' },
    { id: 4, name: 'Cotton', season: 'Kharif', waterRequirement: 'Medium' },
    { id: 5, name: 'Sugarcane', season: 'Year-round', waterRequirement: 'High' }
  ];
  
  const crop = crops.find(c => c.id === cropId);
  
  if (!crop) {
    return res.status(404).json({ msg: 'Crop not found' });
  }
  
  res.json(crop);
});

module.exports = router;