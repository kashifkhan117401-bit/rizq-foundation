import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/causes', label: 'Causes' },
  { to: '/volunteer', label: 'Volunteer' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="bg-white sticky top-0 z-40 shadow-sm">
      <nav className="max-w-7xl mx-auto container-px flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-xl text-primary">
          <span className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-white">R</span>
          Rizq Foundation
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium hover:text-primary transition ${isActive ? 'text-primary' : 'text-gray-700'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/donate" className="btn-accent text-sm !px-5 !py-2.5">
            Donate Now
          </Link>
        </div>

        <button className="md:hidden text-gray-700" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="flex flex-col p-4 gap-3">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="text-gray-700 font-medium">
                {l.label}
              </NavLink>
            ))}
            <Link to="/donate" onClick={() => setOpen(false)} className="btn-accent text-center">
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
