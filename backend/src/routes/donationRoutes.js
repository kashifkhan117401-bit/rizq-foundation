const express = require('express');
const {
  getDonations,
  getDonationByRef,
  createDonation,
  uploadReceipt,
  verifyDonation,
  rejectDonation,
} = require('../controllers/donationController');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');
const router = express.Router();

router.get('/', protect, adminOnly, getDonations);
router.get('/:ref', getDonationByRef);
router.post('/', createDonation);
router.post('/:ref/receipt', upload.single('receipt'), uploadReceipt);
router.put('/:id/verify', protect, adminOnly, verifyDonation);
router.put('/:id/reject', protect, adminOnly, rejectDonation);

module.exports = router;
