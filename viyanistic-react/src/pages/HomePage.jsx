import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Film,
  PenTool,
  Camera,
  GraduationCap,
  Play,
  ArrowRight,
  Award,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import {
  brandInfo,
  services,
  portfolioItems,
  testimonials,
} from '../data/viyanisticData';

const heroSlides = [
  {
    eyebrow: 'DREAM • SHOOT • INSPIRE',
    headlineTop: 'Bringing Stories',
    headlineAccent: 'to Life',
    subtitle:
      'A Film & Media Production House in Chennai, founded by Pavel Navageethan — creating unforgettable cinematic experiences.',
  },
  {
    eyebrow: 'VISUAL EXPRESSION • CHENNAI',
    headlineTop: 'Visualizing',
    headlineAccent: 'Your Vision',
    subtitle:
      'Corporate films, commercials, documentaries, digital designs, and end-to-end event production crafted with passion.',
  },
  {
    eyebrow: 'CINEMA • DESIGN • TRAINING',
    headlineTop: 'Crafting Impact',
    headlineAccent: 'On Screen',
    subtitle:
      'From award-winning Tamil cinema and NGO docu-dramas to hands-on filmmaking & theatre workshops.',
  },
];

const serviceIcons = {
  film: Film,
  pen: PenTool,
  camera: Camera,
  sparkles: GraduationCap,
};

export default function HomePage() {
  const [slideIndex, setSlideIndex] = useState(0);
  const currentSlide = heroSlides[slideIndex];

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[600px] lg:min-h-[680px] flex flex-col justify-between overflow-hidden bg-[#080d14]">
        <img
          src="/images/hero-set.jpg"
          alt="Viyanistic film production set"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070b11] via-[#0b111a]/80 to-[#0b111a]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080d14] via-transparent to-[#070b11]/60" />

        <Navbar transparent />

        <div className="relative z-10 max-w-6xl w-full mx-auto px-6 py-16 lg:py-24">
          <div className="max-w-xl">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-slate-300 mb-4">
              {currentSlide.eyebrow}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
              {currentSlide.headlineTop} <br />
              <span className="text-[#f2b71d]">{currentSlide.headlineAccent}</span>
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-md">
              {currentSlide.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-3 bg-[#f2b71d] hover:bg-[#eab308] text-[#0b111a] font-bold text-sm px-6 py-3 rounded-full transition-all shadow-lg shadow-[#f2b71d]/25"
              >
                <span>Explore Our Work</span>
                <span className="w-6 h-6 rounded-full bg-white text-[#0b111a] flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="relative z-10 pb-6 flex items-center justify-center gap-2.5">
          {heroSlides.map((_, idx) => (
            <button
              key={idx}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setSlideIndex(idx)}
              className={`h-2.5 w-2.5 rounded-full transition-all cursor-pointer ${
                idx === slideIndex
                  ? 'bg-white'
                  : 'border border-slate-400/70 bg-transparent hover:border-white'
              }`}
            />
          ))}
        </div>
      </section>

      {/* ABOUT US PREVIEW (LIGHT) */}
      <section className="bg-[#f6f6f4] text-[#0b111a] py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="md:col-span-6">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0b111a]">
              About Us
            </h2>
            <p className="mt-5 text-slate-600 leading-relaxed text-base sm:text-lg">
              {brandInfo.aboutSummary}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2.5 bg-[#0b111a] hover:bg-[#1a2433] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
              >
                <span>Know More</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <span className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#d99b08]" />
                Founded by Pavel Navageethan
              </span>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="rounded-xl overflow-hidden shadow-xl shadow-black/10 border border-black/5">
              <img
                src="/images/about-clapper.jpg"
                alt="Film clapperboard on studio set"
                className="w-full h-72 sm:h-80 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* OUR SERVICES PREVIEW (DARK) */}
      <section className="bg-[#0b111a] text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Our Services
            </h2>
            <p className="mt-2.5 text-slate-400 text-sm sm:text-base">
              From concept to screen, we handle it all.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((service) => {
              const Icon = serviceIcons[service.icon] || Film;
              return (
                <Link
                  key={service.id}
                  to={`/services/${service.id}`}
                  className="text-center p-7 rounded-xl border border-white/10 bg-[#0f1722]/70 hover:border-[#f2b71d]/60 hover:bg-[#111b29] transition-all group"
                >
                  <div className="w-12 h-12 mx-auto rounded-full border border-[#f2b71d]/40 bg-[#f2b71d]/10 flex items-center justify-center text-[#f2b71d] group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-400 leading-relaxed">
                    {service.subtitle}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR PORTFOLIO PREVIEW (LIGHT) */}
      <section className="bg-[#f6f6f4] text-[#0b111a] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Our Portfolio
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">
              Stories we’ve brought to life.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {portfolioItems.map((project) => (
              <Link
                key={project.id}
                to="/portfolio"
                className="group relative rounded-xl overflow-hidden bg-[#0b111a] aspect-[16/10] shadow-md hover:shadow-xl transition-all text-left"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-[#f2b71d]">
                    {project.category}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-0.5">
                    {project.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL BANNER (DARK) */}
      <section className="relative bg-[#0b111a] text-white py-16 px-6 overflow-hidden">
        <div className="pointer-events-none absolute right-6 top-1/2 -translate-y-1/2 opacity-[0.05]">
          <Film className="w-64 h-64 text-white" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-start gap-5 max-w-2xl">
            <span className="text-5xl sm:text-6xl font-serif leading-none text-[#f2b71d] select-none">
              “
            </span>
            <div>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed font-medium">
                {testimonials[0].quote}
              </p>
              <p className="mt-3 text-sm text-slate-400">
                — {testimonials[0].author} ·{' '}
                <span className="text-slate-500">{testimonials[0].role}</span>
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <div className="w-24 h-24 rounded-full p-1 border-2 border-[#f2b71d]/50 bg-[#121c2b] overflow-hidden shadow-lg">
              <img
                src="/images/portfolio-1.jpg"
                alt="Client spotlight"
                className="w-full h-full object-cover rounded-full grayscale hover:grayscale-0 transition-all"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
