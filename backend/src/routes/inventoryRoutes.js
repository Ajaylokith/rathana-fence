const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const {
  addInventoryItem,
  getInventory,
  getInventoryItem,
  updateInventoryStock,
  getLowStockItems,
  updateInventoryItem,
  deleteInventoryItem,
  getInventoryStats,
} = require('../controllers/inventoryController');

const router = express.Router();

// Admin routes
router.post('/', auth, authorize('admin'), addInventoryItem);
router.patch('/:id/stock', auth, authorize('admin'), updateInventoryStock);
router.patch('/:id', auth, authorize('admin'), updateInventoryItem);
router.delete('/:id', auth, authorize('admin'), deleteInventoryItem);
router.get('/low-stock', auth, authorize('admin'), getLowStockItems);
router.get('/stats', auth, authorize('admin'), getInventoryStats);

// General routes
router.get('/', auth, getInventory);
router.get('/:id', auth, getInventoryItem);

module.exports = router;
