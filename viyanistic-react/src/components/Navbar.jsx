import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Clapperboard, Menu, X } from 'lucide-react';
import { brandInfo } from '../data/viyanisticData';

export function BrandLogo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 group">
      <div className="w-9 h-9 rounded-full border-2 border-[#f2b71d]/90 bg-[#0f1722] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
        <Clapperboard className="w-4.5 h-4.5 text-[#f2b71d]" />
      </div>
      <div className="leading-tight">
        <span className="block text-base font-extrabold tracking-tight text-white">
          {brandInfo.name}
        </span>
        <span className="block text-[10px] uppercase tracking-[0.2em] text-slate-400">
          Productions
        </span>
      </div>
    </Link>
  );
}

const navItems = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar({ transparent = false }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className={`w-full z-30 ${
        transparent
          ? 'relative'
          : 'sticky top-0 bg-[#080d14]/95 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <BrandLogo />

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `pb-1 transition-colors ${
                  isActive
                    ? 'text-white border-b-2 border-[#f2b71d]'
                    : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="bg-[#f2b71d] hover:bg-[#eab308] text-[#0b111a] font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-all shadow-lg shadow-[#f2b71d]/20"
          >
            Get in Touch
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#0b111a] border-t border-white/10 px-6 py-4 space-y-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block py-1.5 text-sm font-medium ${
                  isActive ? 'text-[#f2b71d]' : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
