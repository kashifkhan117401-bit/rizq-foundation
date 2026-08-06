const Donation = require('../models/Donation');
const Campaign = require('../models/Campaign');
const { initiateJazzCashPayment } = require('../services/jazzcashService');
const { initiateEasyPaisaPayment } = require('../services/easypaisaService');
const { sendDonationReceipt } = require('../services/emailService');

// POST /api/payments/jazzcash/initiate
const jazzcashInitiate = async (req, res) => {
  const { transactionRefNo, mobileNumber, cnicLast6 } = req.body;
  if (!transactionRefNo || !mobileNumber || !cnicLast6) {
    return res.status(400).json({ message: 'transactionRefNo, mobileNumber, and cnicLast6 are required' });
  }
  const donation = await Donation.findOne({ transactionRefNo });
  if (!donation) return res.status(404).json({ message: 'Donation not found' });
  if (donation.paymentMethod !== 'jazzcash') {
    return res.status(400).json({ message: 'Donation is not configured for JazzCash payment' });
  }

  try {
    const result = await initiateJazzCashPayment({
      txnRefNo: donation.transactionRefNo,
      amount: donation.amount,
      mobileNumber,
      cnicLast6,
    });

    donation.gatewayResponse = result;
    if (result.pp_ResponseCode === '000') {
      donation.status = 'completed';
      donation.gatewayTxnId = result.pp_RetreivalReferenceNo || null;
    } else {
      donation.status = 'failed';
    }
    await donation.save();

    if (donation.status === 'completed' && donation.campaign) {
      await Campaign.findByIdAndUpdate(donation.campaign, { $inc: { raisedAmount: donation.amount } });
    }
    if (donation.status === 'completed') sendDonationReceipt(donation);

    res.json({ donation, gateway: result });
  } catch (err) {
    donation.status = 'failed';
    donation.notes = err.message;
    await donation.save();
    res.status(502).json({ message: 'JazzCash gateway error', error: err.message });
  }
};

// POST /api/payments/jazzcash/callback (server-to-server webhook, if configured on merchant portal)
const jazzcashCallback = async (req, res) => {
  const { pp_TxnRefNo, pp_ResponseCode } = req.body;
  const donation = await Donation.findOne({ transactionRefNo: pp_TxnRefNo });
  if (donation) {
    donation.status = pp_ResponseCode === '000' ? 'completed' : 'failed';
    donation.gatewayResponse = req.body;
    await donation.save();
    if (donation.status === 'completed' && donation.campaign) {
      await Campaign.findByIdAndUpdate(donation.campaign, { $inc: { raisedAmount: donation.amount } });
    }
  }
  res.status(200).send('OK');
};

// POST /api/payments/easypaisa/initiate
const easypaisaInitiate = async (req, res) => {
  const { transactionRefNo, mobileAccountNo } = req.body;
  if (!transactionRefNo || !mobileAccountNo) {
    return res.status(400).json({ message: 'transactionRefNo and mobileAccountNo are required' });
  }
  const donation = await Donation.findOne({ transactionRefNo });
  if (!donation) return res.status(404).json({ message: 'Donation not found' });
  if (donation.paymentMethod !== 'easypaisa') {
    return res.status(400).json({ message: 'Donation is not configured for EasyPaisa payment' });
  }

  try {
    const result = await initiateEasyPaisaPayment({
      orderId: donation.transactionRefNo,
      amount: donation.amount,
      mobileAccountNo,
      email: donation.donorEmail,
    });

    donation.gatewayResponse = result;
    if (result.responseCode === '0000' || result.status === 'SUCCESS') {
      donation.status = 'completed';
      donation.gatewayTxnId = result.transactionId || null;
    } else {
      donation.status = 'failed';
    }
    await donation.save();

    if (donation.status === 'completed' && donation.campaign) {
      await Campaign.findByIdAndUpdate(donation.campaign, { $inc: { raisedAmount: donation.amount } });
    }
    if (donation.status === 'completed') sendDonationReceipt(donation);

    res.json({ donation, gateway: result });
  } catch (err) {
    donation.status = 'failed';
    donation.notes = err.message;
    await donation.save();
    res.status(502).json({ message: 'EasyPaisa gateway error', error: err.message });
  }
};

// POST /api/payments/easypaisa/callback
const easypaisaCallback = async (req, res) => {
  const { orderId, status } = req.body;
  const donation = await Donation.findOne({ transactionRefNo: orderId });
  if (donation) {
    donation.status = status === 'SUCCESS' ? 'completed' : 'failed';
    donation.gatewayResponse = req.body;
    await donation.save();
    if (donation.status === 'completed' && donation.campaign) {
      await Campaign.findByIdAndUpdate(donation.campaign, { $inc: { raisedAmount: donation.amount } });
    }
  }
  res.status(200).send('OK');
};

// GET /api/payments/bank-details - Meezan Bank details for manual transfer
const getBankDetails = async (req, res) => {
  res.json({
    bankName: 'Meezan Bank Limited',
    accountTitle: process.env.MEEZAN_ACCOUNT_TITLE,
    accountNumber: process.env.MEEZAN_ACCOUNT_NUMBER,
    iban: process.env.MEEZAN_IBAN,
    branch: process.env.MEEZAN_BRANCH,
    branchCode: process.env.MEEZAN_BRANCH_CODE,
    instructions:
      'Transfer the donation amount to the above account, then upload your payment receipt/screenshot along with the transaction reference on the confirmation page.',
  });
};

module.exports = {
  jazzcashInitiate,
  jazzcashCallback,
  easypaisaInitiate,
  easypaisaCallback,
  getBankDetails,
};
