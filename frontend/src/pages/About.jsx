import React from 'react';

export default function About() {
  return (
    <div className="section">
      <h1 className="text-4xl font-extrabold mb-6">About Rizq Foundation</h1>
      <p className="text-gray-700 leading-relaxed mb-4 max-w-3xl">
        Rizq Foundation is a Pakistan-based charitable organization dedicated to providing
        food, clean water, education, and healthcare to underprivileged communities. "Rizq"
        means sustenance — and it is our mission to ensure no family goes without it.
      </p>
      <p className="text-gray-700 leading-relaxed mb-10 max-w-3xl">
        Since our founding, we have partnered with local communities across Pakistan to run
        ration drives, install clean water sources, sponsor orphan education, and provide
        emergency relief. Every donation — whether Zakat, Sadqa, or general giving — is
        channeled directly into programs that create lasting impact.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="card p-6">
          <h3 className="font-bold text-lg mb-2">Our Mission</h3>
          <p className="text-sm text-gray-600">To alleviate poverty and hunger through sustainable, dignified aid.</p>
        </div>
        <div className="card p-6">
          <h3 className="font-bold text-lg mb-2">Our Vision</h3>
          <p className="text-sm text-gray-600">A Pakistan where every household has access to basic needs and opportunity.</p>
        </div>
        <div className="card p-6">
          <h3 className="font-bold text-lg mb-2">Our Values</h3>
          <p className="text-sm text-gray-600">Transparency, dignity, community-driven action, and accountability.</p>
        </div>
      </div>
    </div>
  );
}
