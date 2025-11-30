// server/routes/projects.js
const express = require('express');
const { 
  getProjects, 
  getProject, 
  createProject, 
  updateProject, 
  deleteProject, 
  getFeaturedProjects,
  getProjectsByCategory,
  searchProjects
} = require('../controllers/projects');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(getProjects)
  .post(protect, authorize('admin', 'developer'), createProject);

router.route('/featured').get(getFeaturedProjects);
router.route('/category/:category').get(getProjectsByCategory);
router.route('/search').get(searchProjects);

router.route('/:slug')
  .get(getProject)
  .put(protect, authorize('admin', 'developer'), updateProject)
  .delete(protect, authorize('admin', 'developer'), deleteProject);

module.exports = router;