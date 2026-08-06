import React, { useState } from 'react';
import api from '../api/client';

export default function Volunteer() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', city: '', areaOfInterest: 'general', message: '' });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/volunteers', form);
      setSent(true);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
  };

  if (sent) {
    return (
      <div className="section max-w-lg text-center">
        <h1 className="text-2xl font-bold mb-3">Thank you for signing up!</h1>
        <p className="text-gray-600">Our volunteer coordinator will reach out to you soon.</p>
      </div>
    );
  }

  return (
    <div className="section max-w-xl">
      <h1 className="text-3xl font-extrabold mb-2">Become a Volunteer</h1>
      <p className="text-gray-600 mb-8">Join our team and help us reach more families in need.</p>
      {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-5">{error}</div>}
      <form onSubmit={submit} className="card p-6 space-y-4">
        <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" />
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" />
        <input required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" />
        <input required placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" />
        <select value={form.areaOfInterest} onChange={(e) => setForm({ ...form, areaOfInterest: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5">
          <option value="general">General Volunteering</option>
          <option value="fundraising">Fundraising</option>
          <option value="fieldwork">Field Distribution</option>
          <option value="social_media">Social Media</option>
          <option value="events">Events</option>
        </select>
        <textarea placeholder="Tell us about yourself (optional)" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" />
        <button type="submit" className="btn-primary w-full">Sign Up to Volunteer</button>
      </form>
    </div>
  );
}
