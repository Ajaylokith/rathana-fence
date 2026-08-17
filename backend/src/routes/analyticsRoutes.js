const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const {
  getDashboardStats,
  getAnalytics,
  getInventoryAnalytics,
} = require('../controllers/analyticsController');

const router = express.Router();

// Admin routes
router.get('/dashboard', auth, authorize('admin'), getDashboardStats);
router.get('/analytics', auth, authorize('admin'), getAnalytics);
router.get('/inventory', auth, authorize('admin'), getInventoryAnalytics);

module.exports = router;
