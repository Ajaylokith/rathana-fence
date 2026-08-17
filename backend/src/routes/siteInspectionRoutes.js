const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const {
  scheduleSiteInspection,
  getProjectInspection,
  completeInspection,
  uploadInspectionPhotos,
  getAllInspections,
} = require('../controllers/siteInspectionController');

const router = express.Router();

// Admin routes
router.post('/', auth, authorize('admin'), scheduleSiteInspection);
router.patch('/:id/complete', auth, authorize('admin'), completeInspection);
router.post('/:id/photos', auth, authorize('admin'), uploadInspectionPhotos);
router.get('/', auth, authorize('admin'), getAllInspections);

// Customer routes
router.get('/project/:projectId', auth, getProjectInspection);

module.exports = router;
