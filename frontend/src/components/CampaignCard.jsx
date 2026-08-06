import React from 'react';
import { Link } from 'react-router-dom';

export default function CampaignCard({ campaign }) {
  const percent = campaign.goalAmount
    ? Math.min(100, Math.round((campaign.raisedAmount / campaign.goalAmount) * 100))
    : 0;

  return (
    <div className="card overflow-hidden flex flex-col">
      <div className="h-44 bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-bold text-xl">
        {campaign.coverImage ? (
          <img src={campaign.coverImage} alt={campaign.title} className="w-full h-full object-cover" />
        ) : (
          campaign.category?.toUpperCase()
        )}
      </div>
      <div className="p-5 flex flex-col flex-1">
        <span className="text-xs font-semibold text-accent uppercase tracking-wide mb-1">
          {campaign.category?.replace('_', ' ')}
        </span>
        <h3 className="font-bold text-lg mb-2">{campaign.title}</h3>
        <p className="text-sm text-gray-600 mb-4 flex-1">{campaign.shortDescription}</p>

        <div className="mb-2">
          <div className="w-full bg-gray-100 rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: `${percent}%` }} />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Rs. {campaign.raisedAmount?.toLocaleString()} raised</span>
            <span>{percent}%</span>
          </div>
        </div>

        <Link to={`/causes/${campaign.slug}`} className="btn-primary text-center mt-3 text-sm !py-2.5">
          Donate to this cause
        </Link>
      </div>
    </div>
  );
}
