const mongoose = require('mongoose');

const volunteerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    areaOfInterest: { type: String, default: 'general' },
    message: { type: String, default: '' },
    status: { type: String, enum: ['new', 'contacted', 'onboarded', 'rejected'], default: 'new' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Volunteer', volunteerSchema);
