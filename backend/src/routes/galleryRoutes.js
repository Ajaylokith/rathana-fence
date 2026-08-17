const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const {
  createGallery,
  uploadGalleryPhotos,
  getProjectGallery,
  getPublicGallery,
  getGallery,
  updateGallery,
  deleteGallery,
} = require('../controllers/galleryController');

const router = express.Router();

// Admin routes
router.post('/', auth, authorize('admin'), createGallery);
router.post('/:id/photos', auth, authorize('admin'), uploadGalleryPhotos);
router.patch('/:id', auth, authorize('admin'), updateGallery);
router.delete('/:id', auth, authorize('admin'), deleteGallery);

// General routes
router.get('/public', getPublicGallery);
router.get('/project/:projectId', getProjectGallery);
router.get('/:id', getGallery);

module.exports = router;
