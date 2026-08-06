import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import CampaignCard from '../components/CampaignCard';

export default function Home() {
  const [campaigns, setCampaigns] = useState([]);
  const [stats, setStats] = useState({ totalRaised: 0, totalDonors: 0, totalDonations: 0 });

  useEffect(() => {
    api.get('/campaigns?featured=true').then((res) => setCampaigns(res.data)).catch(() => {});
    api.get('/stats').then((res) => setStats(res.data)).catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto container-px py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5">
              Sustaining Lives, <br /> Sharing Hope
            </h1>
            <p className="text-lg text-teal-50 mb-8 max-w-md">
              Rizq Foundation delivers food, clean water, education and healthcare to
              underserved communities across Pakistan — through Zakat, Sadqa and general
              donations.
            </p>
            <div className="flex gap-4 flex-wrap">
              <Link to="/donate" className="btn-accent">Donate Now</Link>
              <Link to="/causes" className="bg-white/10 border border-white/40 px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition">
                View Causes
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur">
              <p className="text-3xl font-extrabold">Rs. {stats.totalRaised.toLocaleString()}</p>
              <p className="text-teal-100 text-sm mt-1">Total Raised</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur">
              <p className="text-3xl font-extrabold">{stats.totalDonors}</p>
              <p className="text-teal-100 text-sm mt-1">Generous Donors</p>
            </div>
            <div className="bg-white/10 rounded-xl p-6 backdrop-blur col-span-2">
              <p className="text-3xl font-extrabold">{stats.totalDonations}</p>
              <p className="text-teal-100 text-sm mt-1">Donations Completed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Orphan Support + Donation Images */}
      <section className="section bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto container-px grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-primary font-semibold mb-3">Orphan Support</p>
            <h2 className="text-4xl font-extrabold mb-5">Support orphaned children through dignified donations</h2>
            <p className="text-gray-600 text-lg mb-8">
              Your gift helps provide food, shelter, education and medical care to vulnerable children across Pakistan.
              Every donation creates moments of relief and hope for families who need it most.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1551217749-41e74f522ad4?auto=format&fit=crop&w=900&q=80"
                  alt="Smiling child receiving support"
                  className="w-full h-56 object-cover"
                />
              </div>
              <div className="rounded-3xl overflow-hidden shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1540606921970-b1f81b8e0a2a?auto=format&fit=crop&w=900&q=80"
                  alt="Children learning together"
                  className="w-full h-56 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl overflow-hidden shadow-lg h-64">
              <img
                src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=900&q=80"
                alt="Volunteer handing food to child"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-3xl overflow-hidden shadow-lg h-64">
              <img
                src="https://images.unsplash.com/photo-1560072810-7e3b746ce6ad?auto=format&fit=crop&w=900&q=80"
                alt="Child receiving a donation package"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Causes */}
      <section className="section">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-extrabold">Featured Causes</h2>
          <Link to="/causes" className="text-primary font-semibold hover:underline">View all →</Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {campaigns.length === 0 && (
            <p className="text-gray-500 col-span-full">No featured causes right now — check back soon.</p>
          )}
          {campaigns.map((c) => (
            <CampaignCard key={c._id} campaign={c} />
          ))}
        </div>
      </section>

      {/* Payment Methods strip */}
      <section className="bg-gray-50 py-14">
        <div className="max-w-5xl mx-auto container-px text-center">
          <h2 className="text-2xl font-bold mb-3">Donate the way that's easiest for you</h2>
          <p className="text-gray-600 mb-8">We accept donations through the following secure methods</p>
          <div className="flex flex-wrap justify-center gap-6">
            {['JazzCash', 'EasyPaisa', 'Meezan Bank'].map((m) => (
              <div key={m} className="card px-8 py-6 font-semibold text-gray-700">{m}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
