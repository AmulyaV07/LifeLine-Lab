const express = require('express');
const Test = require('../models/Test');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/tests
// @desc    Get all tests
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, search, popular, isPackage } = req.query;
    
    let query = { isActive: true };
    
    if (category && category !== 'all') {
      query.category = category;
    }
    
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }
    
    if (popular === 'true') {
      query.isPopular = true;
    }
    
    if (isPackage !== undefined) {
      query.isPackage = isPackage === 'true';
    }

    const tests = await Test.find(query).sort({ isPopular: -1, name: 1 });
    
    res.json({
      success: true,
      count: tests.length,
      tests
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/tests/categories
// @desc    Get all categories
// @access  Public
router.get('/categories', async (req, res) => {
  try {
    const categories = [
      { id: 'cbc', name: 'CBC & Blood Tests', icon: 'tint' },
      { id: 'diabetes', name: 'Diabetes', icon: 'chart-line' },
      { id: 'lipid', name: 'Lipid Profile', icon: 'heart' },
      { id: 'liver', name: 'Liver Function', icon: 'liver' },
      { id: 'kidney', name: 'Kidney Function', icon: 'kidneys' },
      { id: 'electrolytes', name: 'Electrolytes', icon: 'bolt' },
      { id: 'infection', name: 'Infection & Immunity', icon: 'shield-virus' },
      { id: 'immunity', name: 'Immunity Tests', icon: 'shield-alt' },
      { id: 'hormones', name: 'Hormones', icon: 'venus-mars' },
      { id: 'vitamins', name: 'Vitamins & Minerals', icon: 'pills' },
      { id: 'cardiac', name: 'Cardiac Markers', icon: 'heartbeat' },
      { id: 'coagulation', name: 'Coagulation', icon: 'band-aid' },
      { id: 'cancer', name: 'Cancer Markers', icon: 'ribbon' },
      { id: 'special', name: 'Special Tests', icon: 'microscope' },
      { id: 'package', name: 'Health Packages', icon: 'box' }
    ];

    // Get count for each category
    for (let cat of categories) {
      cat.count = await Test.countDocuments({ category: cat.id, isActive: true });
    }

    res.json({
      success: true,
      categories
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/tests/packages
// @desc    Get all packages
// @access  Public
router.get('/packages', async (req, res) => {
  try {
    const packages = await Test.find({ isPackage: true, isActive: true })
      .populate('testsIncluded', 'name price');
    
    res.json({
      success: true,
      packages
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/tests/:id
// @desc    Get single test
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const test = await Test.findById(req.params.id).populate('testsIncluded', 'name price');
    
    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'Test not found'
      });
    }

    res.json({
      success: true,
      test
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/tests
// @desc    Create test (Admin)
// @access  Private/Admin
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const test = await Test.create(req.body);
    res.status(201).json({
      success: true,
      test
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   PUT /api/tests/:id
// @desc    Update test (Admin)
// @access  Private/Admin
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const test = await Test.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'Test not found'
      });
    }

    res.json({
      success: true,
      test
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   DELETE /api/tests/:id
// @desc    Delete test (Admin)
// @access  Private/Admin
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const test = await Test.findByIdAndUpdate(req.params.id, { isActive: false });

    if (!test) {
      return res.status(404).json({
        success: false,
        message: 'Test not found'
      });
    }

    res.json({
      success: true,
      message: 'Test deleted successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
