// server/routes/clientRequests.js
const express = require('express');
const { 
  createClientRequest, 
  getAllRequests, 
  getRequest, 
  updateRequest, 
  deleteRequest,
  assignRequest,
  addMessage
} = require('../controllers/clientRequests');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .post(createClientRequest)
  .get(protect, authorize('admin', 'developer'), getAllRequests);

router.route('/:id')
  .get(protect, getRequest)
  .put(protect, updateRequest)
  .delete(protect, authorize('admin', 'developer'), deleteRequest);

router.route('/:id/assign').put(protect, authorize('admin'), assignRequest);
router.route('/:id/message').post(protect, addMessage);

module.exports = router;