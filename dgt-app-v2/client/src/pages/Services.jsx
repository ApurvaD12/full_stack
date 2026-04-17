import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';

const serviceColors = {
  'web-development': { accent: '#2563eb', light: 'rgba(37,99,235,0.08)', border: 'rgba(37,99,235,0.2)' },
  'app-development': { accent: '#7c3aed', light: 'rgba(124,58,237,0.08)', border: 'rgba(124,58,237,0.2)' },
};

const getEmoji = (s) => {
  if (s.slug === 'web-development') return '🌐';
  if (s.slug === 'app-development') return '📱';
  return '💡';
};

function useReveal() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
}

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  useReveal();

  useEffect(() => {
    axios.get('/api/services')
      .then(r => { setServices(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  // Scroll to anchor after services load
  useEffect(() => {
    if (!loading && location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100);
    }
  }, [loading, location.hash]);

  return (
    <main className="pt-16">
      {/* Hero */}
      <section className="animated-gradient py-24 text-center relative overflow-hidden">
        <div className="orb w-96 h-96 bg-accent/15 -top-20 -left-20" />
        <div className="orb w-64 h-64 bg-purple-400/10 bottom-0 right-10" />
        <div className="relative max-w-4xl mx-auto px-4">
          <span className="section-label text-accent-light">What We Offer</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-5 animate-fade-up">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Comprehensive digital solutions built with cutting-edge technology to accelerate your business.
          </p>
        </div>
      </section>

      {/* Services */}
      {loading ? (
        <div className="py-32 text-center">
          <div className="w-12 h-12 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Loading services...</p>
        </div>
      ) : services.length === 0 ? (
        <div className="py-32 text-center text-gray-400">No services available.</div>
      ) : (
        services.map((s, i) => {
          const colors = serviceColors[s.slug] || serviceColors['web-development'];
          const emoji = getEmoji(s);
          const isEven = i % 2 === 0;

          return (
            <section key={s._id} id={s.slug} className={`py-24 ${isEven ? 'bg-white' : 'bg-light'}`}>
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                {/* Service header */}
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-16 reveal">
                  <div className="w-20 h-20 rounded-3xl flex items-center justify-center text-4xl shadow-xl flex-shrink-0"
                    style={{ background: colors.light, border: `2px solid ${colors.border}` }}>
                    {emoji}
                  </div>
                  <div>
                    <h2 className="text-4xl font-black text-primary">{s.title}</h2>
                    <p className="text-gray-500 mt-2 max-w-2xl leading-relaxed">{s.description}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                  {/* Features */}
                  <div className="reveal-left">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-bold"
                        style={{ background: colors.accent }}>✦</div>
                      <h3 className="text-xl font-bold text-primary">What We Offer</h3>
                    </div>
                    <div className="space-y-3">
                      {s.features?.map((f, fi) => (
                        <div key={fi} className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-border hover:border-accent/30 hover:shadow-md transition-all duration-300 group">
                          <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform"
                            style={{ background: colors.accent }}>
                            {fi + 1}
                          </div>
                          <p className="text-gray-700 text-sm leading-relaxed">{f}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div className="reveal-right">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-bold"
                        style={{ background: colors.accent }}>★</div>
                      <h3 className="text-xl font-bold text-primary">Why Choose Us</h3>
                    </div>
                    <div className="space-y-3">
                      {s.benefits?.map((b, bi) => (
                        <div key={bi} className="flex items-start gap-4 p-4 rounded-2xl border border-border"
                          style={{ background: colors.light }}>
                          <span className="text-gold text-lg flex-shrink-0 mt-0.5">★</span>
                          <p className="text-gray-700 text-sm leading-relaxed">{b}</p>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack */}
                    {s.techStack?.length > 0 && (
                      <div className="mt-8">
                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Tech Stack</p>
                        <div className="flex flex-wrap gap-2">
                          {s.techStack.map(t => (
                            <span key={t} className="bg-white border border-border text-gray-600 text-xs px-3 py-1.5 rounded-full font-medium hover:border-accent/40 hover:text-accent transition-colors">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <Link to="/contact"
                      className="mt-8 inline-flex items-center gap-2 text-white font-semibold px-6 py-3 rounded-xl transition-all hover:opacity-90 hover:shadow-lg shadow-md hover:-translate-y-0.5"
                      style={{ background: colors.accent }}>
                      Contact Us
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          );
        })
      )}

      {/* CTA */}
      <section className="py-20 animated-gradient text-center relative overflow-hidden">
        <div className="orb w-80 h-80 bg-accent/20 -top-10 right-10" />
        <div className="relative max-w-2xl mx-auto px-4 reveal">
          <h2 className="text-3xl font-black text-white mb-4">Have a Project in Mind?</h2>
          <p className="text-gray-400 mb-8">Let's discuss your project requirements and build something extraordinary.</p>
          <Link to="/contact" className="btn-primary text-base px-10 py-4">Contact Us</Link>
        </div>
      </section>
    </main>
  );
}
