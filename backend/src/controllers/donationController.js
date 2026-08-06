const Donation = require('../models/Donation');
const Campaign = require('../models/Campaign');
const { generateTxnRef } = require('../utils/generateRef');
const { sendDonationReceipt } = require('../services/emailService');

// GET /api/donations (admin) - list + filter
const getDonations = async (req, res) => {
  const { status, paymentMethod, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (paymentMethod) filter.paymentMethod = paymentMethod;

  const donations = await Donation.find(filter)
    .populate('campaign', 'title slug')
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));

  const total = await Donation.countDocuments(filter);
  res.json({ donations, total, page: Number(page), pages: Math.ceil(total / limit) });
};

// GET /api/donations/:ref
const getDonationByRef = async (req, res) => {
  const donation = await Donation.findOne({ transactionRefNo: req.params.ref }).populate(
    'campaign',
    'title slug'
  );
  if (!donation) return res.status(404).json({ message: 'Donation not found' });
  res.json(donation);
};

// POST /api/donations - create a pending donation record (before payment redirect/manual transfer)
const createDonation = async (req, res) => {
  const {
    donorName,
    donorEmail,
    donorPhone,
    isAnonymous,
    campaign,
    donationType,
    amount,
    paymentMethod,
  } = req.body;

  if (!donorName || !donorEmail || !donorPhone || !amount || !paymentMethod) {
    return res.status(400).json({ message: 'Missing required donation fields' });
  }

  const transactionRefNo = generateTxnRef();

  const donation = await Donation.create({
    donorName,
    donorEmail,
    donorPhone,
    isAnonymous: !!isAnonymous,
    campaign: campaign || null,
    donationType: donationType || (campaign ? 'campaign' : 'general'),
    amount,
    paymentMethod,
    transactionRefNo,
    status: paymentMethod === 'meezan_bank_transfer' ? 'pending' : 'processing',
  });

  res.status(201).json(donation);
};

// POST /api/donations/:ref/receipt - upload bank transfer proof (Meezan Bank)
const uploadReceipt = async (req, res) => {
  const donation = await Donation.findOne({ transactionRefNo: req.params.ref });
  if (!donation) return res.status(404).json({ message: 'Donation not found' });
  const allowedMethods = ['jazzcash', 'easypaisa', 'meezan_bank_transfer'];
  if (!allowedMethods.includes(donation.paymentMethod)) {
    return res.status(400).json({ message: 'Receipt uploads are not supported for this payment method' });
  }
  if (!req.file) return res.status(400).json({ message: 'Receipt file required' });

  const wasCompleted = donation.status === 'completed';
  donation.receiptUrl = `/uploads/receipts/${req.file.filename}`;
  donation.bankTxnReference = req.body.bankTxnReference || null;
  donation.status = 'completed';
  await donation.save();

  if (!wasCompleted && donation.campaign) {
    await Campaign.findByIdAndUpdate(donation.campaign, {
      $inc: { raisedAmount: donation.amount },
    });
  }

  if (!wasCompleted) {
    sendDonationReceipt(donation);
  }

  res.json({ message: 'Payment confirmed and donation completed', donation });
};

// PUT /api/donations/:id/verify (admin) - approve a manual bank transfer / mark completed
const verifyDonation = async (req, res) => {
  const donation = await Donation.findById(req.params.id);
  if (!donation) return res.status(404).json({ message: 'Donation not found' });

  donation.status = 'completed';
  donation.verifiedBy = req.user._id;
  donation.verifiedAt = new Date();
  await donation.save();

  if (donation.campaign) {
    await Campaign.findByIdAndUpdate(donation.campaign, {
      $inc: { raisedAmount: donation.amount },
    });
  }

  sendDonationReceipt(donation);
  res.json(donation);
};

// PUT /api/donations/:id/reject (admin)
const rejectDonation = async (req, res) => {
  const donation = await Donation.findById(req.params.id);
  if (!donation) return res.status(404).json({ message: 'Donation not found' });
  donation.status = 'failed';
  donation.notes = req.body.notes || donation.notes;
  await donation.save();
  res.json(donation);
};

module.exports = {
  getDonations,
  getDonationByRef,
  createDonation,
  uploadReceipt,
  verifyDonation,
  rejectDonation,
};
