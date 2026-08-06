const express = require('express');
const {
  createVolunteer,
  getVolunteers,
  createContactMessage,
  getContactMessages,
  getPublicStats,
} = require('../controllers/miscController');
const { protect, adminOnly } = require('../middleware/auth');
const router = express.Router();

router.post('/volunteers', createVolunteer);
router.get('/volunteers', protect, adminOnly, getVolunteers);
router.post('/contact', createContactMessage);
router.get('/contact', protect, adminOnly, getContactMessages);
router.get('/stats', getPublicStats);

module.exports = router;
