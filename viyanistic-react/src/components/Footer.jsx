import { Link } from 'react-router-dom';
import {
  MapPin,
  Mail,
  Phone,
  Youtube,
  Instagram,
  Facebook,
  Linkedin,
} from 'lucide-react';
import { brandInfo } from '../data/viyanisticData';
import { BrandLogo } from './Navbar';

export default function Footer() {
  return (
    <footer className="bg-[#070b11] text-slate-400 pt-14 pb-10 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-6 pb-10 border-b border-white/10 text-sm">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#f2b71d] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-white font-semibold mb-1">Chennai Studio</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                {brandInfo.contact.address}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-[#f2b71d] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-white font-semibold mb-1">Email Us</h4>
              <a
                href={`mailto:${brandInfo.contact.email}`}
                className="text-slate-300 hover:text-[#f2b71d] transition-colors text-xs"
              >
                {brandInfo.contact.email}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-[#f2b71d] shrink-0 mt-0.5" />
            <div>
              <h4 className="text-white font-semibold mb-1">Call Us</h4>
              <p className="text-slate-300 text-xs">
                {brandInfo.contact.phones.join('  •  ')}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <BrandLogo />

          <nav className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-300">
            <Link to="/" className="hover:text-[#f2b71d] transition-colors">
              Home
            </Link>
            <Link to="/about" className="hover:text-[#f2b71d] transition-colors">
              About
            </Link>
            <Link to="/services" className="hover:text-[#f2b71d] transition-colors">
              Services
            </Link>
            <Link to="/portfolio" className="hover:text-[#f2b71d] transition-colors">
              Portfolio
            </Link>
            <Link to="/contact" className="hover:text-[#f2b71d] transition-colors">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3 text-slate-300">
            <Link
              to="/contact"
              aria-label="YouTube"
              className="p-2 rounded-full bg-white/5 hover:bg-[#f2b71d] hover:text-[#0b111a] transition-colors"
            >
              <Youtube className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              aria-label="Instagram"
              className="p-2 rounded-full bg-white/5 hover:bg-[#f2b71d] hover:text-[#0b111a] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              aria-label="Facebook"
              className="p-2 rounded-full bg-white/5 hover:bg-[#f2b71d] hover:text-[#0b111a] transition-colors"
            >
              <Facebook className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              aria-label="LinkedIn"
              className="p-2 rounded-full bg-white/5 hover:bg-[#f2b71d] hover:text-[#0b111a] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <p className="mt-8 text-center text-[11px] text-slate-500">
          {brandInfo.copyright}
        </p>
      </div>
    </footer>
  );
}
