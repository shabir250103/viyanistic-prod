import { useState } from 'react';
import { MapPin, Mail, Phone, CheckCircle2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { brandInfo } from '../data/viyanisticData';

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Film Making',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setFormState({
      name: '',
      email: '',
      phone: '',
      service: 'Film Making',
      message: '',
    });
  };

  return (
    <>
      <PageHeader
        eyebrow="LET'S CHAT"
        title="Contact"
        accent="Viyanistic"
        subtitle="Reach out to our Chennai production studio for film production, digital design, events, or training workshops."
      />

      <section className="bg-[#f6f6f4] text-[#0b111a] py-16 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10">
          {/* Studio Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0b111a] text-white rounded-2xl p-7 space-y-6 shadow-xl">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#f2b71d]">
                  Studio Details
                </span>
                <h2 className="mt-1 text-2xl font-extrabold">Get in Touch</h2>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#f2b71d] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-white">Address</h3>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {brandInfo.contact.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#f2b71d] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-white">Email</h3>
                  <a
                    href={`mailto:${brandInfo.contact.email}`}
                    className="text-xs text-slate-300 hover:text-[#f2b71d] transition-colors mt-1 inline-block"
                  >
                    {brandInfo.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#f2b71d] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-white">Phone</h3>
                  <div className="text-xs text-slate-300 mt-1 space-y-1">
                    {brandInfo.contact.phones.map((num) => (
                      <p key={num}>{num}</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-7 sm:p-9 border border-black/5 shadow-md">
            {submitted ? (
              <div className="py-12 text-center">
                <CheckCircle2 className="w-12 h-12 text-[#d99b08] mx-auto" />
                <h3 className="mt-4 text-2xl font-extrabold text-[#0b111a]">
                  Thanks for submitting!
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Our Chennai production team will review your inquiry and respond shortly.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 bg-[#0b111a] text-white text-sm font-semibold px-6 py-2.5 rounded-full cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="text-2xl font-extrabold text-[#0b111a]">
                  Send a Message
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#f6f6f4] border border-black/10 text-sm text-[#0b111a] focus:outline-none focus:border-[#d99b08]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#f6f6f4] border border-black/10 text-sm text-[#0b111a] focus:outline-none focus:border-[#d99b08]"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState({ ...formState, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#f6f6f4] border border-black/10 text-sm text-[#0b111a] focus:outline-none focus:border-[#d99b08]"
                  />
                  <select
                    value={formState.service}
                    onChange={(e) =>
                      setFormState({ ...formState, service: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-[#f6f6f4] border border-black/10 text-sm text-[#0b111a] focus:outline-none focus:border-[#d99b08]"
                  >
                    <option>Film Making</option>
                    <option>Digital Designs</option>
                    <option>Event Management</option>
                    <option>Workshop & Training</option>
                  </select>
                </div>
                <textarea
                  rows={5}
                  required
                  placeholder="Tell us about your project, timeline, and goals..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-lg bg-[#f6f6f4] border border-black/10 text-sm text-[#0b111a] focus:outline-none focus:border-[#d99b08]"
                />
                <button
                  type="submit"
                  className="w-full bg-[#f2b71d] hover:bg-[#eab308] text-[#0b111a] font-bold text-sm py-3.5 rounded-full transition-colors cursor-pointer"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
