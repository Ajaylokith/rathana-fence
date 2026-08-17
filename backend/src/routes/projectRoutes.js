const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const {
  createProject,
  getCustomerProjects,
  getProject,
  updateProjectStatus,
  updateProjectProgress,
  getAllProjects,
} = require('../controllers/projectController');

const router = express.Router();

// Customer routes
router.post('/', auth, createProject);
router.get('/my-projects', auth, getCustomerProjects);
router.get('/:id', auth, getProject);

// Admin routes
router.get('/', auth, authorize('admin'), getAllProjects);
router.patch('/:id/status', auth, authorize('admin'), updateProjectStatus);
router.patch('/:id/progress', auth, authorize('admin'), updateProjectProgress);

module.exports = router;
