import { Monitor, Zap, User, UtensilsCrossed, Dumbbell, BookOpen, ArrowRight } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: <Monitor size={24} />,
      title: 'Business Website',
      desc: 'Complete multi-page website for your business with all sections — Home, About, Services, Contact and more.',
      features: ['5–7 Pages', 'Contact Form', 'Google Maps', 'SEO Ready'],
      color: '#3b82f6',
    },
    {
      icon: <Zap size={24} />,
      title: 'Landing Page',
      desc: 'High-converting single page designed to turn visitors into customers or leads for your offers.',
      features: ['Single Page', 'CTA Focused', 'Fast Loading', 'WhatsApp CTA'],
      color: '#8b5cf6',
    },
    {
      icon: <User size={24} />,
      title: 'Portfolio Website',
      desc: 'Showcase your work, skills and achievements with a stunning personal or professional portfolio.',
      features: ['Project Gallery', 'Skills Section', 'Resume Ready', 'Contact Page'],
      color: '#06b6d4',
    },
    {
      icon: <UtensilsCrossed size={24} />,
      title: 'Restaurant Website',
      desc: 'Mouth-watering restaurant websites with digital menu, gallery and online inquiry forms.',
      features: ['Digital Menu', 'Photo Gallery', 'Table Booking', 'Location Map'],
      color: '#f59e0b',
    },
    {
      icon: <Dumbbell size={24} />,
      title: 'Gym Website',
      desc: 'Powerful gym websites with class schedules, membership plans, trainer profiles and more.',
      features: ['Class Schedule', 'Membership Plans', 'Trainer Profiles', 'Lead Capture'],
      color: '#ef4444',
    },
    {
      icon: <BookOpen size={24} />,
      title: 'Coaching Website',
      desc: 'Professional websites for coaching institutes, tutors and educators to attract more students.',
      features: ['Course Listing', 'Batch Schedule', 'Fee Structure', 'Enquiry Form'],
      color: '#10b981',
    },
  ]

  return (
    <section id="services">
      <div className="grid-bg" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="text-center" style={{ marginBottom: 60 }}>
          <div className="section-tag">What I Offer</div>
          <h2 className="section-title">Services Designed for<br /><span className="gradient-text">Local Businesses</span></h2>
          <div className="divider divider-center" />
          <p className="section-subtitle">Every website is built with your customers in mind — fast, mobile-first, and designed to generate real leads.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {services.map((s, i) => (
            <div key={s.title} className="card" style={{ padding: 28, position: 'relative', overflow: 'hidden', cursor: 'default' }}>
              {/* Colored top border */}
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: s.color, opacity: 0.7 }} />
              
              {/* Glow */}
              <div style={{
                position: 'absolute', top: -40, right: -40, width: 120, height: 120,
                borderRadius: '50%', background: s.color, opacity: 0.04,
                pointerEvents: 'none',
              }} />

              <div style={{
                width: 52, height: 52, borderRadius: 14,
                background: `${s.color}18`, border: `1px solid ${s.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: s.color, marginBottom: 20,
              }}>{s.icon}</div>

              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 13.5, lineHeight: 1.7, marginBottom: 20 }}>{s.desc}</p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
                {s.features.map(f => (
                  <span key={f} style={{
                    fontSize: 11.5, padding: '3px 10px', borderRadius: 100,
                    background: `${s.color}12`, border: `1px solid ${s.color}25`,
                    color: s.color,
                  }}>{f}</span>
                ))}
              </div>

              <a href="https://wa.me/918810230538?text=Hi%20Varun%2C%20I%20want%20a%20" target="_blank" rel="noopener noreferrer"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: s.color, fontSize: 13, fontWeight: 600, textDecoration: 'none' }}
                onMouseEnter={e => e.currentTarget.style.gap = '10px'}
                onMouseLeave={e => e.currentTarget.style.gap = '6px'}
              >
                Get a Quote <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          #services .container > div:last-child { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          #services .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
