import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/client';

export default function CampaignDetail() {
  const { slug } = useParams();
  const [campaign, setCampaign] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    api
      .get(`/campaigns/${slug}`)
      .then((res) => setCampaign(res.data))
      .catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) return <div className="section">Campaign not found.</div>;
  if (!campaign) return <div className="section">Loading...</div>;

  const percent = campaign.goalAmount
    ? Math.min(100, Math.round((campaign.raisedAmount / campaign.goalAmount) * 100))
    : 0;

  return (
    <div className="section">
      <span className="text-xs font-semibold text-accent uppercase tracking-wide">{campaign.category?.replace('_', ' ')}</span>
      <h1 className="text-3xl md:text-4xl font-extrabold mt-2 mb-4">{campaign.title}</h1>

      <div className="h-64 rounded-xl bg-gradient-to-br from-primary to-primary-light mb-8" />

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">{campaign.description}</p>
        </div>
        <div className="card p-6 h-fit">
          <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: `${percent}%` }} />
          </div>
          <div className="flex justify-between text-sm text-gray-600 mb-4">
            <span>Rs. {campaign.raisedAmount?.toLocaleString()} raised</span>
            <span>{percent}%</span>
          </div>
          <p className="text-sm text-gray-500 mb-6">Goal: Rs. {campaign.goalAmount?.toLocaleString()}</p>
          <Link to={`/donate?campaign=${campaign.slug}`} className="btn-accent block text-center">
            Donate to this Cause
          </Link>
        </div>
      </div>
    </div>
  );
}
