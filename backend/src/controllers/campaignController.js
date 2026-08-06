const Campaign = require('../models/Campaign');

const slugify = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

// GET /api/campaigns
const getCampaigns = async (req, res) => {
  const { category, status = 'active', featured } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (status) filter.status = status;
  if (featured) filter.isFeatured = featured === 'true';
  const campaigns = await Campaign.find(filter).sort({ createdAt: -1 });
  res.json(campaigns);
};

// GET /api/campaigns/:slug
const getCampaignBySlug = async (req, res) => {
  const campaign = await Campaign.findOne({ slug: req.params.slug });
  if (!campaign) return res.status(404).json({ message: 'Campaign not found' });
  res.json(campaign);
};

// POST /api/campaigns (admin)
const createCampaign = async (req, res) => {
  const body = req.body;
  const slug = body.slug ? slugify(body.slug) : slugify(body.title);
  const campaign = await Campaign.create({ ...body, slug });
  res.status(201).json(campaign);
};

// PUT /api/campaigns/:id (admin)
const updateCampaign = async (req, res) => {
  const campaign = await Campaign.findById(req.params.id);
  if (!campaign) return res.status(404).json({ message: 'Campaign not found' });
  Object.assign(campaign, req.body);
  if (req.body.title && !req.body.slug) campaign.slug = slugify(req.body.title);
  await campaign.save();
  res.json(campaign);
};

// DELETE /api/campaigns/:id (admin)
const deleteCampaign = async (req, res) => {
  const campaign = await Campaign.findById(req.params.id);
  if (!campaign) return res.status(404).json({ message: 'Campaign not found' });
  await campaign.deleteOne();
  res.json({ message: 'Campaign removed' });
};

module.exports = {
  getCampaigns,
  getCampaignBySlug,
  createCampaign,
  updateCampaign,
  deleteCampaign,
};
