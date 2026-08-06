const Volunteer = require('../models/Volunteer');
const ContactMessage = require('../models/ContactMessage');
const Donation = require('../models/Donation');
const { sendContactNotification } = require('../services/emailService');

// POST /api/volunteers
const createVolunteer = async (req, res) => {
  const volunteer = await Volunteer.create(req.body);
  res.status(201).json(volunteer);
};

// GET /api/volunteers (admin)
const getVolunteers = async (req, res) => {
  const volunteers = await Volunteer.find().sort({ createdAt: -1 });
  res.json(volunteers);
};

// POST /api/contact
const createContactMessage = async (req, res) => {
  const msg = await ContactMessage.create(req.body);
  sendContactNotification(msg);
  res.status(201).json({ message: 'Message received, we will get back to you soon.' });
};

// GET /api/contact (admin)
const getContactMessages = async (req, res) => {
  const messages = await ContactMessage.find().sort({ createdAt: -1 });
  res.json(messages);
};

// GET /api/stats - public impact stats for homepage
const getPublicStats = async (req, res) => {
  const totalRaisedAgg = await Donation.aggregate([
    { $match: { status: 'completed' } },
    { $group: { _id: null, total: { $sum: '$amount' } } },
  ]);
  const totalDonors = await Donation.distinct('donorEmail', { status: 'completed' });
  const totalDonations = await Donation.countDocuments({ status: 'completed' });

  res.json({
    totalRaised: totalRaisedAgg[0]?.total || 0,
    totalDonors: totalDonors.length,
    totalDonations,
  });
};

module.exports = {
  createVolunteer,
  getVolunteers,
  createContactMessage,
  getContactMessages,
  getPublicStats,
};
