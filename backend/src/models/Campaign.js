const mongoose = require('mongoose');

const campaignSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    category: {
      type: String,
      enum: ['zakat', 'sadqa', 'food', 'education', 'health', 'water', 'orphan_care', 'emergency', 'general'],
      default: 'general',
    },
    shortDescription: { type: String, required: true, maxlength: 300 },
    description: { type: String, required: true },
    coverImage: { type: String, default: '' },
    goalAmount: { type: Number, required: true, min: 0 },
    raisedAmount: { type: Number, default: 0, min: 0 },
    currency: { type: String, default: 'PKR' },
    status: { type: String, enum: ['active', 'completed', 'paused'], default: 'active' },
    isFeatured: { type: Boolean, default: false },
    startDate: { type: Date, default: Date.now },
    endDate: { type: Date },
  },
  { timestamps: true }
);

campaignSchema.virtual('progressPercent').get(function () {
  if (!this.goalAmount) return 0;
  return Math.min(100, Math.round((this.raisedAmount / this.goalAmount) * 100));
});

campaignSchema.set('toJSON', { virtuals: true });
campaignSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Campaign', campaignSchema);
