import { ExternalLink, Eye } from 'lucide-react'

export default function Portfolio() {
  const projects = [
    {
      emoji: '🏋️',
      title: 'PowerFit Gym',
      category: 'Gym Website',
      desc: 'A bold, high-energy gym website with membership plans, class schedules, trainer profiles and a powerful lead capture form.',
      tags: ['Landing Page', 'Class Schedule', 'Membership Plans'],
      gradient: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 40%, #0f3460 100%)',
      accent: '#ef4444',
      features: ['Responsive Design', 'WhatsApp CTA', 'SEO Optimized'],
    },
    {
      emoji: '✂️',
      title: 'GlowUp Salon',
      category: 'Salon Website',
      desc: 'An elegant, feminine salon website showcasing services, before/after gallery, pricing packages and easy appointment booking.',
      tags: ['Service Gallery', 'Booking Form', 'Price List'],
      gradient: 'linear-gradient(135deg, #1a0a1e 0%, #2d1a3e 40%, #4a1d6b 100%)',
      accent: '#ec4899',
      features: ['Gallery Section', 'Online Booking', 'Instagram Feed'],
    },
    {
      emoji: '🍽️',
      title: 'Spice Route Kitchen',
      category: 'Restaurant Website',
      desc: 'A vibrant restaurant website with digital menu, food gallery, location map and table reservation functionality.',
      tags: ['Digital Menu', 'Reservation', 'Photo Gallery'],
      gradient: 'linear-gradient(135deg, #1a0f00 0%, #2d1a00 40%, #5c3200 100%)',
      accent: '#f59e0b',
      features: ['Online Menu', 'Reservation Form', 'Google Maps'],
    },
    {
      emoji: '📚',
      title: 'BrightMind Coaching',
      category: 'Coaching Institute',
      desc: 'A professional coaching institute website with course listings, batch schedules, faculty profiles and student testimonials.',
      tags: ['Course Listings', 'Faculty Profiles', 'Fee Structure'],
      gradient: 'linear-gradient(135deg, #001a0f 0%, #002d1a 40%, #005c35 100%)',
      accent: '#10b981',
      features: ['Course Details', 'Enquiry Form', 'Results Section'],
    },
  ]

  return (
    <section id="portfolio" style={{ background: 'var(--bg-secondary)' }}>
      <div className="grid-bg" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="text-center" style={{ marginBottom: 60 }}>
          <div className="section-tag">My Work</div>
          <h2 className="section-title">Recent <span className="gradient-text">Portfolio Projects</span></h2>
          <div className="divider divider-center" />
          <p className="section-subtitle">Real websites built for real businesses. Every project is unique, fast and mobile-responsive.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
          {projects.map((p, i) => (
            <div key={p.title} className="card" style={{ overflow: 'hidden', cursor: 'default' }}>
              {/* Project preview */}
              <div style={{
                height: 220, background: p.gradient, position: 'relative',
                display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden',
              }}>
                {/* Browser chrome mockup */}
                <div style={{
                  width: '85%', height: '85%', borderRadius: 10, overflow: 'hidden',
                  background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)',
                  boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 30px ${p.accent}30`,
                  display: 'flex', flexDirection: 'column',
                }}>
                  {/* Browser bar */}
                  <div style={{
                    height: 28, background: 'rgba(255,255,255,0.05)',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px',
                  }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#ef4444' }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#f59e0b' }} />
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
                    <div style={{
                      flex: 1, height: 16, borderRadius: 4, margin: '0 8px',
                      background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <span style={{ fontSize: 9, color: 'rgba(255,255,255,0.4)' }}>varunwebstudio.in</span>
                    </div>
                  </div>
                  {/* Page preview */}
                  <div style={{ flex: 1, padding: 12, display: 'flex', flexDirection: 'column', gap: 8, overflow: 'hidden' }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span style={{ fontSize: 28 }}>{p.emoji}</span>
                      <div>
                        <div style={{ width: 80, height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.2)', marginBottom: 4 }} />
                        <div style={{ width: 120, height: 6, borderRadius: 4, background: 'rgba(255,255,255,0.1)' }} />
                      </div>
                    </div>
                    <div style={{ width: '100%', height: 6, borderRadius: 4, background: 'rgba(255,255,255,0.08)' }} />
                    <div style={{ width: '80%', height: 6, borderRadius: 4, background: 'rgba(255,255,255,0.06)' }} />
                    <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                      <div style={{ height: 24, borderRadius: 6, flex: 1, background: p.accent + '40' }} />
                      <div style={{ height: 24, borderRadius: 6, flex: 1, background: 'rgba(255,255,255,0.06)' }} />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, marginTop: 4 }}>
                      {[1,2,3].map(n => (
                        <div key={n} style={{ height: 40, borderRadius: 6, background: 'rgba(255,255,255,0.05)' }} />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Category badge */}
                <div style={{
                  position: 'absolute', top: 16, left: 16,
                  background: p.accent + '20', border: `1px solid ${p.accent}40`,
                  color: p.accent, fontSize: 11, fontWeight: 600, padding: '4px 12px', borderRadius: 100,
                }}>{p.category}</div>
              </div>

              {/* Project info */}
              <div style={{ padding: '24px 28px' }}>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700, marginBottom: 10 }}>{p.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: 13.5, lineHeight: 1.7, marginBottom: 16 }}>{p.desc}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                  {p.tags.map(t => (
                    <span key={t} style={{
                      fontSize: 11.5, padding: '3px 10px', borderRadius: 100,
                      background: 'var(--blue-glow)', border: '1px solid var(--border)',
                      color: 'var(--blue-light)',
                    }}>{t}</span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                  <a href="https://wa.me/918810230538?text=Hi%20Varun%2C%20I%20want%20a%20similar%20website%20like%20this%20project"
                    target="_blank" rel="noopener noreferrer" className="btn btn-primary"
                    style={{ padding: '10px 20px', fontSize: 13 }}>
                    <Eye size={15} /> Live Demo
                  </a>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <ExternalLink size={13} /> Contact for live preview
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 20 }}>Want a website like these for your business?</p>
          <a href="https://wa.me/918810230538?text=Hi%20Varun%2C%20I%20want%20a%20website%20for%20my%20business" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Start Your Project Today
          </a>
        </div>
      </div>
      <style>{`
        @media (max-width: 700px) {
          #portfolio .container > div:nth-child(3) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
