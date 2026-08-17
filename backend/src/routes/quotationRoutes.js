const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const {
  createQuotation,
  sendQuotation,
  approveQuotation,
  rejectQuotation,
  getProjectQuotation,
  getQuotation,
  updateQuotation,
  replyToQuotation,
  getCustomerQuotations,
  getAllQuotations,
} = require('../controllers/quotationController');

const router = express.Router();

// Customer routes
router.get('/my-quotations', auth, getCustomerQuotations);

// Admin routes
router.get('/', auth, authorize('admin'), getAllQuotations);
router.post('/', auth, authorize('admin'), createQuotation);
router.patch('/:id', auth, authorize('admin'), updateQuotation);
router.post('/:id/send', auth, authorize('admin'), sendQuotation);
router.post('/:id/reply', auth, authorize('admin'), replyToQuotation);

// Shared routes
router.get('/:id', auth, getQuotation);
router.patch('/:id/approve', auth, approveQuotation);
router.patch('/:id/reject', auth, rejectQuotation);

// Project quotation
router.get('/project/:projectId', auth, getProjectQuotation);

module.exports = router;
