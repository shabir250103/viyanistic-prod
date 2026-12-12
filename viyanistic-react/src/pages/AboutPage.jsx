import { Link } from 'react-router-dom';
import { Award, Film, Users, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { brandInfo } from '../data/viyanisticData';

const filmography = [
  { title: 'V1', role: 'Director (Feature Film)' },
  { title: 'Kuttram Kadithal', role: 'Actor — 2015 National Award Movie' },
  { title: 'Madras', role: 'Actor — Acting Debut' },
  { title: 'Vadachennai', role: 'Actor' },
  { title: 'Peranbu', role: 'Actor' },
  { title: 'Magalir Mattum', role: 'Actor' },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="WHO WE ARE"
        title="The Story Behind"
        accent="Viyanistic"
        subtitle="A Chennai-based film and media production house driven by visual expression, storytelling craft, and creative excellence."
      />

      {/* Company Overview (Light) */}
      <section className="bg-[#f6f6f4] text-[#0b111a] py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#d99b08]">
              Visual Expression
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
              Delivering Cinematic Excellence
            </h2>
            <p className="mt-5 text-slate-600 leading-relaxed text-base">
              {brandInfo.aboutSummary}
            </p>
            <p className="mt-4 text-slate-600 leading-relaxed text-base">
              {brandInfo.founderBio}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 bg-[#0b111a] hover:bg-[#1a2433] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
              >
                <span>Explore Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-[#f2b71d] hover:bg-[#eab308] text-[#0b111a] text-sm font-bold px-6 py-3 rounded-full transition-colors"
              >
                <span>Work With Us</span>
              </Link>
            </div>
          </div>

          <div className="md:col-span-6 space-y-5">
            <div className="rounded-xl overflow-hidden shadow-xl border border-black/5">
              <img
                src="/images/about-clapper.jpg"
                alt="Viyanistic studio clapperboard"
                className="w-full h-72 object-cover"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white rounded-xl p-4 border border-black/5 shadow-sm text-center">
                <Film className="w-5 h-5 text-[#d99b08] mx-auto" />
                <p className="mt-2 text-lg font-extrabold">15+</p>
                <p className="text-[11px] text-slate-500">Film Formats</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-black/5 shadow-sm text-center">
                <Award className="w-5 h-5 text-[#d99b08] mx-auto" />
                <p className="mt-2 text-lg font-extrabold">Award</p>
                <p className="text-[11px] text-slate-500">Winning Cinema</p>
              </div>
              <div className="bg-white rounded-xl p-4 border border-black/5 shadow-sm text-center">
                <Users className="w-5 h-5 text-[#d99b08] mx-auto" />
                <p className="mt-2 text-lg font-extrabold">Chennai</p>
                <p className="text-[11px] text-slate-500">Production Hub</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Filmography (Dark) */}
      <section className="bg-[#0b111a] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#f2b71d]">
              Founder Spotlight
            </span>
            <h2 className="mt-2 text-3xl font-extrabold">
              Pavel Navageethan — Filmography & Craft
            </h2>
            <p className="mt-2 text-slate-400 text-sm">
              Actor, Writer, Director & Professional Trainer in Tamil Cinema.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filmography.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-[#0f1722] border border-white/10 hover:border-[#f2b71d]/50 transition-colors"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#f2b71d]">
                  Cinema Credit
                </span>
                <h3 className="mt-1 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{item.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
