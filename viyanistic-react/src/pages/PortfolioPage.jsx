import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { portfolioItems } from '../data/viyanisticData';

const categories = ['All', ...new Set(portfolioItems.map((p) => p.category))];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  const filtered =
    selectedCategory === 'All'
      ? portfolioItems
      : portfolioItems.filter((p) => p.category === selectedCategory);

  return (
    <>
      <PageHeader
        eyebrow="OUR PORTFOLIO"
        title="Stories We’ve"
        accent="Brought to Life"
        subtitle="Feature films, corporate productions, documentaries, and multi-cam visual experiences."
      />

      <section className="bg-[#f6f6f4] text-[#0b111a] py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap items-center gap-3 pb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#0b111a] text-white'
                    : 'bg-white text-slate-600 border border-black/10 hover:border-[#0b111a]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-7">
            {filtered.map((project) => (
              <button
                key={project.id}
                onClick={() => setActiveProject(project)}
                className="group bg-white rounded-2xl overflow-hidden border border-black/5 shadow-md hover:shadow-xl transition-all text-left cursor-pointer"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#0b111a]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#d99b08]">
                    {project.category}
                  </span>
                  <h2 className="mt-1 text-xl font-extrabold text-[#0b111a]">
                    {project.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 bg-[#f2b71d] hover:bg-[#eab308] text-[#0b111a] font-bold text-sm px-7 py-3.5 rounded-full transition-colors shadow-lg shadow-[#f2b71d]/20"
            >
              <span>Start Your Project With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {activeProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0f1722] border border-white/10 rounded-2xl max-w-2xl w-full overflow-hidden relative shadow-2xl">
            <button
              onClick={() => setActiveProject(null)}
              className="absolute right-4 top-4 z-10 bg-black/60 hover:bg-black text-white p-2 rounded-full cursor-pointer"
              aria-label="Close project"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activeProject.image}
              alt={activeProject.title}
              className="w-full h-64 sm:h-80 object-cover"
            />
            <div className="p-6">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#f2b71d]">
                {activeProject.category}
              </span>
              <h3 className="text-2xl font-bold text-white mt-1">
                {activeProject.title}
              </h3>
              <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                {activeProject.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
