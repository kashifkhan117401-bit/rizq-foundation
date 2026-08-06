import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

function AdminShell({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto container-px h-16 flex items-center justify-between">
          <Link to="/admin" className="font-extrabold text-primary">Rizq Admin</Link>
          <nav className="hidden sm:flex gap-6 text-sm font-medium text-gray-600">
            <Link to="/admin" className="hover:text-primary">Overview</Link>
            <Link to="/admin/donations" className="hover:text-primary">Donations</Link>
            <Link to="/admin/campaigns" className="hover:text-primary">Campaigns</Link>
            <Link to="/admin/volunteers" className="hover:text-primary">Volunteers</Link>
            <Link to="/admin/messages" className="hover:text-primary">Messages</Link>
          </nav>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-gray-500">{user?.name}</span>
            <button onClick={() => { logout(); navigate('/admin/login'); }} className="text-red-600 font-medium">Logout</button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto container-px py-8">{children}</main>
    </div>
  );
}

function Overview() {
  const [stats, setStats] = useState(null);
  useEffect(() => { api.get('/stats').then((res) => setStats(res.data)); }, []);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Overview</h1>
      <div className="grid sm:grid-cols-3 gap-6">
        <div className="card p-6"><p className="text-3xl font-extrabold text-primary">Rs. {stats?.totalRaised?.toLocaleString() || 0}</p><p className="text-sm text-gray-500 mt-1">Total Raised</p></div>
        <div className="card p-6"><p className="text-3xl font-extrabold text-primary">{stats?.totalDonors || 0}</p><p className="text-sm text-gray-500 mt-1">Unique Donors</p></div>
        <div className="card p-6"><p className="text-3xl font-extrabold text-primary">{stats?.totalDonations || 0}</p><p className="text-sm text-gray-500 mt-1">Completed Donations</p></div>
      </div>
    </div>
  );
}

function Donations() {
  const [data, setData] = useState({ donations: [] });
  const [statusFilter, setStatusFilter] = useState('');

  const load = () => {
    const q = statusFilter ? `?status=${statusFilter}` : '';
    api.get(`/donations${q}`).then((res) => setData(res.data));
  };
  useEffect(load, [statusFilter]);

  const verify = async (id) => { await api.put(`/donations/${id}/verify`); load(); };
  const reject = async (id) => { await api.put(`/donations/${id}/reject`); load(); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Donations</h1>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="processing">Processing</option>
          <option value="completed">Completed</option>
          <option value="failed">Failed</option>
        </select>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500">
            <tr>
              <th className="p-3">Ref</th><th className="p-3">Donor</th><th className="p-3">Amount</th>
              <th className="p-3">Method</th><th className="p-3">Status</th><th className="p-3">Receipt</th><th className="p-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.donations.map((d) => (
              <tr key={d._id} className="border-t">
                <td className="p-3 font-mono text-xs">{d.transactionRefNo}</td>
                <td className="p-3">{d.donorName}<br /><span className="text-gray-400 text-xs">{d.donorEmail}</span></td>
                <td className="p-3">Rs. {d.amount.toLocaleString()}</td>
                <td className="p-3 capitalize">{d.paymentMethod.replace('_', ' ')}</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    d.status === 'completed' ? 'bg-green-100 text-green-700' :
                    d.status === 'failed' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>{d.status}</span>
                </td>
                <td className="p-3">
                  {d.receiptUrl ? <a href={d.receiptUrl} target="_blank" rel="noreferrer" className="text-primary underline">View</a> : '—'}
                </td>
                <td className="p-3 space-x-2">
                  {d.status !== 'completed' && <button onClick={() => verify(d._id)} className="text-green-600 font-medium">Verify</button>}
                  {d.status !== 'failed' && <button onClick={() => reject(d._id)} className="text-red-600 font-medium">Reject</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Campaigns() {
  const [campaigns, setCampaigns] = useState([]);
  const [form, setForm] = useState({ title: '', category: 'general', shortDescription: '', description: '', goalAmount: '' });
  const [showForm, setShowForm] = useState(false);

  const load = () => api.get('/campaigns?status=active').then((res) => setCampaigns(res.data));
  useEffect(load, []);

  const create = async (e) => {
    e.preventDefault();
    await api.post('/campaigns', { ...form, goalAmount: Number(form.goalAmount) });
    setForm({ title: '', category: 'general', shortDescription: '', description: '', goalAmount: '' });
    setShowForm(false);
    load();
  };

  const remove = async (id) => { await api.delete(`/campaigns/${id}`); load(); };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Campaigns</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary text-sm !px-4 !py-2">{showForm ? 'Cancel' : '+ New Campaign'}</button>
      </div>

      {showForm && (
        <form onSubmit={create} className="card p-6 mb-6 space-y-3">
          <input required placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5">
            {['general', 'food', 'water', 'education', 'health', 'zakat', 'sadqa', 'orphan_care', 'emergency'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input required placeholder="Short description" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" />
          <textarea required placeholder="Full description" rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" />
          <input required type="number" placeholder="Goal amount (PKR)" value={form.goalAmount} onChange={(e) => setForm({ ...form, goalAmount: e.target.value })} className="w-full border border-gray-300 rounded-lg px-4 py-2.5" />
          <button type="submit" className="btn-primary">Create Campaign</button>
        </form>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {campaigns.map((c) => (
          <div key={c._id} className="card p-5">
            <p className="font-semibold">{c.title}</p>
            <p className="text-xs text-gray-500 mb-2 capitalize">{c.category}</p>
            <p className="text-sm text-gray-600 mb-3">Rs. {c.raisedAmount.toLocaleString()} / {c.goalAmount.toLocaleString()}</p>
            <button onClick={() => remove(c._id)} className="text-red-600 text-sm font-medium">Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Volunteers() {
  const [volunteers, setVolunteers] = useState([]);
  useEffect(() => { api.get('/volunteers').then((res) => setVolunteers(res.data)); }, []);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Volunteers</h1>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-left text-gray-500"><tr><th className="p-3">Name</th><th className="p-3">Contact</th><th className="p-3">City</th><th className="p-3">Interest</th></tr></thead>
          <tbody>
            {volunteers.map((v) => (
              <tr key={v._id} className="border-t">
                <td className="p-3">{v.name}</td>
                <td className="p-3">{v.email}<br /><span className="text-xs text-gray-400">{v.phone}</span></td>
                <td className="p-3">{v.city}</td>
                <td className="p-3 capitalize">{v.areaOfInterest.replace('_', ' ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Messages() {
  const [messages, setMessages] = useState([]);
  useEffect(() => { api.get('/contact').then((res) => setMessages(res.data)); }, []);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Contact Messages</h1>
      <div className="space-y-4">
        {messages.map((m) => (
          <div key={m._id} className="card p-5">
            <p className="font-semibold">{m.subject}</p>
            <p className="text-xs text-gray-500 mb-2">{m.name} &middot; {m.email}</p>
            <p className="text-sm text-gray-700">{m.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  return (
    <AdminShell>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/donations" element={<Donations />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/volunteers" element={<Volunteers />} />
        <Route path="/messages" element={<Messages />} />
      </Routes>
    </AdminShell>
  );
}
