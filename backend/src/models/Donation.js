const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema(
  {
    donorName: { type: String, required: true, trim: true },
    donorEmail: { type: String, required: true, trim: true, lowercase: true },
    donorPhone: { type: String, required: true, trim: true },
    isAnonymous: { type: Boolean, default: false },
    campaign: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign', default: null },
    donationType: {
      type: String,
      enum: ['zakat', 'sadqa', 'general', 'campaign'],
      default: 'general',
    },
    amount: { type: Number, required: true, min: 1 },
    currency: { type: String, default: 'PKR' },
    paymentMethod: {
      type: String,
      enum: ['jazzcash', 'easypaisa', 'meezan_bank_transfer'],
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'processing', 'completed', 'failed', 'cancelled'],
      default: 'pending',
    },
    transactionRefNo: { type: String, unique: true, sparse: true },
    gatewayTxnId: { type: String, default: null },
    gatewayResponse: { type: mongoose.Schema.Types.Mixed, default: null },
    receiptUrl: { type: String, default: null },
    bankTxnReference: { type: String, default: null },
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    verifiedAt: { type: Date, default: null },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Donation', donationSchema);
