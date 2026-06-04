import { IndianRupee, Clock, Smartphone, MessageSquare, Search, Headphones, Award, RefreshCw } from 'lucide-react'

export default function WhyMe() {
  const reasons = [
    { icon: <IndianRupee size={22} />, title: 'Affordable Pricing', desc: 'Premium quality websites at prices that make sense for small Indian businesses. No hidden costs ever.', color: '#22c55e' },
    { icon: <Clock size={22} />, title: 'Fast Delivery', desc: 'Your website will be ready in 7 days or less. Quick turnaround without sacrificing quality.', color: '#3b82f6' },
    { icon: <Smartphone size={22} />, title: 'Mobile Responsive', desc: 'All websites are 100% mobile-friendly. Looks perfect on phones, tablets and desktops.', color: '#8b5cf6' },
    { icon: <MessageSquare size={22} />, title: 'WhatsApp Support', desc: 'Direct communication on WhatsApp throughout the project. Quick responses, no email delays.', color: '#25d366' },
    { icon: <Search size={22} />, title: 'SEO Friendly', desc: 'Websites built with SEO best practices so your business can rank higher on Google.', color: '#f59e0b' },
    { icon: <Award size={22} />, title: 'Premium Design', desc: 'Modern, professional designs that give your business a premium look and build trust.', color: '#ec4899' },
    { icon: <Headphones size={22} />, title: 'Post-Launch Support', desc: 'I\'m here even after delivery. Get support for updates, fixes and changes.', color: '#06b6d4' },
    { icon: <RefreshCw size={22} />, title: 'Free Revisions', desc: 'Not satisfied? I\'ll revise until you\'re 100% happy with the result.', color: '#ef4444' },
  ]

  return (
    <section id="why-me" style={{ background: 'var(--bg-secondary)' }}>
      <div className="grid-bg" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="text-center" style={{ marginBottom: 60 }}>
          <div className="section-tag">Why Choose Me</div>
          <h2 className="section-title">Everything Your Business<br /><span className="gradient-text">Deserves</span></h2>
          <div className="divider divider-center" />
          <p className="section-subtitle">Here's what makes Varun Web Studio different from other web developers.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 18 }}>
          {reasons.map((r, i) => (
            <div key={r.title} className="card" style={{ padding: '24px 20px', textAlign: 'center' }}>
              <div style={{
                width: 56, height: 56, borderRadius: 16,
                background: `${r.color}15`, border: `1px solid ${r.color}25`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: r.color, margin: '0 auto 16px',
              }}>{r.icon}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, marginBottom: 10 }}>{r.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: 13, lineHeight: 1.7 }}>{r.desc}</p>
            </div>
          ))}
        </div>

        {/* Highlight banner */}
        <div style={{
          marginTop: 48, padding: '32px 40px',
          background: 'linear-gradient(135deg, rgba(59,130,246,0.1), rgba(139,92,246,0.1))',
          border: '1px solid rgba(59,130,246,0.2)', borderRadius: 20,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20,
        }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, marginBottom: 8 }}>
              Ready to grow your business online?
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: 15 }}>Get a free consultation and quote — no obligation.</p>
          </div>
          <a href="https://wa.me/918810230538?text=Hi%20Varun%2C%20I%20want%20to%20discuss%20my%20website%20project" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Free Consultation on WhatsApp
          </a>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          #why-me .container > div:nth-child(3) { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          #why-me .container > div:nth-child(3) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
