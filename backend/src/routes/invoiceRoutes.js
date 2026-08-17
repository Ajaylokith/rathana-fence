const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const {
  createInvoice,
  getInvoice,
  getProjectInvoices,
  getCustomerInvoices,
  updateInvoiceStatus,
  recordPayment,
  getAllInvoices,
} = require('../controllers/invoiceController');

const router = express.Router();

// Admin routes
router.post('/', auth, authorize('admin'), createInvoice);
router.patch('/:id/status', auth, authorize('admin'), updateInvoiceStatus);
router.post('/:id/payment', auth, authorize('admin'), recordPayment);
router.get('/', auth, authorize('admin'), getAllInvoices);
router.get('/project/:projectId', auth, authorize('admin'), getProjectInvoices);

// Customer routes
router.get('/my-invoices', auth, getCustomerInvoices);
router.get('/:id', auth, getInvoice);

module.exports = router;
