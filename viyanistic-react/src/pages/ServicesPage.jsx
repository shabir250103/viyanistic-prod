import { useParams, Link, useNavigate } from 'react-router-dom';
import { Film, PenTool, Camera, GraduationCap, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { services } from '../data/viyanisticData';

const serviceIcons = {
  film: Film,
  pen: PenTool,
  camera: Camera,
  sparkles: GraduationCap,
};

export default function ServicesPage() {
  const { serviceId } = useParams();
  const navigate = useNavigate();

  const activeService =
    services.find((s) => s.id === serviceId) || services[0];

  return (
    <>
      <PageHeader
        eyebrow="WHAT WE DO"
        title="Our"
        accent="Services"
        subtitle="From corporate & NGO filmmaking to digital designs, event production, and community workshops."
      />

      {/* Category Tabs (Dark) */}
      <section className="bg-[#0b111a] border-b border-white/10 px-6 py-6">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-3">
          {services.map((service) => {
            const Icon = serviceIcons[service.icon] || Film;
            const isActive = service.id === activeService.id;
            return (
              <button
                key={service.id}
                onClick={() => navigate(`/services/${service.id}`)}
                className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#f2b71d] text-[#0b111a] shadow-lg shadow-[#f2b71d]/20'
                    : 'bg-[#0f1722] text-slate-300 border border-white/10 hover:border-[#f2b71d]/50 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{service.title}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Active Service Details (Light) */}
      <section className="bg-[#f6f6f4] text-[#0b111a] py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#d99b08]">
                {activeService.subtitle}
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight">
                {activeService.title}
              </h2>
              <p className="mt-2 text-slate-600 max-w-2xl">
                {activeService.description}
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#0b111a] hover:bg-[#1a2433] text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors shrink-0"
            >
              <span>Request a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeService.items.map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-xl p-6 border border-black/5 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#d99b08]">
                  {item.tag}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-[#0b111a]">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
