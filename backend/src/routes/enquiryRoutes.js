const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const {
  createEnquiry,
  getCustomerEnquiries,
  getEnquiry,
  getAllEnquiries,
  approveEnquiry,
  rejectEnquiry,
  updateEnquiry,
  replyToEnquiry,
} = require('../controllers/enquiryController');

const router = express.Router();

// Customer routes
router.post('/', auth, createEnquiry);
router.get('/my-enquiries', auth, getCustomerEnquiries);
router.get('/:id', auth, getEnquiry);

// Admin routes
router.get('/', auth, authorize('admin'), getAllEnquiries);
router.patch('/:id/approve', auth, authorize('admin'), approveEnquiry);
router.patch('/:id/reject', auth, authorize('admin'), rejectEnquiry);
router.post('/:id/reply', auth, authorize('admin'), replyToEnquiry);
router.patch('/:id', auth, authorize('admin'), updateEnquiry);

module.exports = router;
