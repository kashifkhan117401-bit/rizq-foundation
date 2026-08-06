import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto container-px py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-white font-bold text-lg mb-3">Rizq Foundation</h3>
          <p className="text-sm leading-relaxed">
            Sustaining lives and sharing hope through food, water, education and healthcare
            programs across Pakistan.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-white">About Us</Link></li>
            <li><Link to="/causes" className="hover:text-white">Our Causes</Link></li>
            <li><Link to="/volunteer" className="hover:text-white">Volunteer</Link></li>
            <li><Link to="/donate" className="hover:text-white">Donate</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Payment Methods</h4>
          <ul className="space-y-2 text-sm">
            <li>JazzCash</li>
            <li>EasyPaisa</li>
            <li>Meezan Bank Transfer</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>Karachi, Pakistan</li>
            <li>info@rizqfoundation.org</li>
            <li>+92 300 0000000</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 py-5 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Rizq Foundation. All rights reserved.
      </div>
    </footer>
  );
}
