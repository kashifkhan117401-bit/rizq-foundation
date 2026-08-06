import React, { useEffect, useState } from 'react';
import api from '../api/client';
import CampaignCard from '../components/CampaignCard';

const focusAreas = [
  {
    title: 'Food Security',
    description:
      'Deliver hot meals, grocery packs and meal vouchers to families facing hunger in urban and rural neighborhoods across Pakistan.',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Clean Water',
    description:
      'Build and repair water systems, hand pumps, and filtration units so children and women can access safe drinking water without walking miles.',
    image:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Education',
    description:
      'Support school supplies, tutoring and sponsorship for children from low-income households, keeping them in class and out of child labor.',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Healthcare',
    description:
      'Provide medical camps, vaccination drives and essential medicine to families who otherwise lack access to basic health services.',
    image:
      'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Orphan Support',
    description:
      'Deliver emotional care, education support and daily essentials to orphaned children so they can grow with dignity and hope.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Emergency Relief',
    description:
      'Respond quickly to floods, heat waves and displacement by delivering emergency kits, shelter and urgent cash aid.',
    image:
      'https://images.unsplash.com/photo-1483721310020-03333e577078?auto=format&fit=crop&w=900&q=80',
  },
];

const categories = [
  { value: '', label: 'All' },
  { value: 'food', label: 'Food' },
  { value: 'water', label: 'Water' },
  { value: 'education', label: 'Education' },
  { value: 'health', label: 'Health' },
  { value: 'orphan_care', label: 'Orphan Care' },
  { value: 'emergency', label: 'Emergency' },
];

export default function Causes() {
  const [campaigns, setCampaigns] = useState([]);
  const [featuredCampaigns, setFeaturedCampaigns] = useState([]);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/campaigns?featured=true')
      .then((res) => setFeaturedCampaigns(res.data))
      .catch(() => setFeaturedCampaigns([]));
  }, []);

  useEffect(() => {
    setLoading(true);
    const query = category ? `?category=${category}` : '';
    api
      .get(`/campaigns${query}`)
      .then((res) => setCampaigns(res.data))
      .catch(() => setCampaigns([]))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <div className="section">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-extrabold mb-3">Our Causes</h1>
        <p className="text-gray-600 text-lg">
          Rizq Foundation focuses on urgent relief and long-term empowerment across Pakistan. Browse our priority causes and discover the impact your support creates.
        </p>
      </div>

      <section className="mb-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-primary font-semibold mb-2">Featured Causes</p>
            <h2 className="text-3xl font-extrabold">Campaigns selected for urgent impact</h2>
          </div>
          <p className="text-sm text-gray-500 max-w-xl">
            These campaigns have been highlighted for urgent need and significant community impact. Your support here helps deliver fast relief and reliable progress.
          </p>
        </div>

        {featuredCampaigns.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-gray-300 p-10 text-center text-gray-600">
            No featured causes are available right now. Please check back soon for updates.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCampaigns.map((campaign) => (
              <CampaignCard key={campaign._id} campaign={campaign} />
            ))}
          </div>
        )}
      </section>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3 mb-14">
        {focusAreas.map((area) => (
          <div key={area.title} className="rounded-3xl overflow-hidden shadow-lg border border-gray-100 bg-white">
            <div className="h-48 overflow-hidden">
              <img src={area.image} alt={area.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-5">
              <h2 className="text-xl font-bold mb-2">{area.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed">{area.description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mb-8">
        <h2 className="text-3xl font-extrabold mb-3">Support a cause that matters</h2>
        <p className="text-gray-600 max-w-3xl">
          Each cause is rooted in real need: feeding families, restoring safe drinking water, supporting schools,
          funding healthcare access, caring for orphaned children, and responding to emergencies with speed and dignity.
          You can choose a campaign from the list below or give to general relief to help where need is highest.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((c) => (
          <button
            key={c.value}
            onClick={() => setCategory(c.value)}
            className={`px-4 py-2 rounded-full text-sm font-medium border transition ${
              category === c.value ? 'bg-primary text-white border-primary' : 'border-gray-300 text-gray-600 hover:border-primary'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-gray-500">Loading causes...</p>
      ) : campaigns.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gray-300 p-10 text-center text-gray-600">
          <p className="mb-3">No active campaigns found in this category yet.</p>
          <p>Check back soon or donate to general relief to support ongoing work across all our causes.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.map((c) => (
            <CampaignCard key={c._id} campaign={c} />
          ))}
        </div>
      )}
    </div>
  );
}
