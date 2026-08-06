const express = require('express');
const {
  jazzcashInitiate,
  jazzcashCallback,
  easypaisaInitiate,
  easypaisaCallback,
  getBankDetails,
} = require('../controllers/paymentController');
const router = express.Router();

router.get('/bank-details', getBankDetails);
router.post('/jazzcash/initiate', jazzcashInitiate);
router.post('/jazzcash/callback', jazzcashCallback);
router.post('/easypaisa/initiate', easypaisaInitiate);
router.post('/easypaisa/callback', easypaisaCallback);

module.exports = router;
