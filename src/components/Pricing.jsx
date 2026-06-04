import { Check, Zap, Star, Crown } from 'lucide-react'

export default function Pricing() {
  const plans = [
    {
      icon: <Zap size={22} />,
      name: 'Starter',
      price: '₹2,999',
      desc: 'Perfect for new businesses that need a simple, clean online presence.',
      features: [
        '3-Page Website',
        'Mobile Responsive',
        'Contact Form',
        'WhatsApp Button',
        'Basic SEO',
        '1 Month Support',
        'Free Deployment',
      ],
      notIncluded: ['Custom Animations', 'E-commerce', 'Blog Section'],
      cta: 'Get Starter Plan',
      color: '#3b82f6',
      popular: false,
    },
    {
      icon: <Star size={22} />,
      name: 'Business',
      price: '₹5,999',
      desc: 'The most popular plan for growing businesses that want to stand out.',
      features: [
        '6-Page Website',
        'Mobile Responsive',
        'Contact & Enquiry Forms',
        'WhatsApp Integration',
        'On-Page SEO',
        'Google Analytics',
        'Social Media Links',
        '3 Months Support',
        'Free Deployment',
        'Revision Rounds: 3',
      ],
      notIncluded: ['E-commerce Cart', 'Custom Web App'],
      cta: 'Get Business Plan',
      color: '#8b5cf6',
      popular: true,
    },
    {
      icon: <Crown size={22} />,
      name: 'Premium',
      price: '₹9,999',
      desc: 'Full-featured website with everything you need to dominate your market.',
      features: [
        '10+ Page Website',
        'Mobile Responsive',
        'Advanced Animations',
        'WhatsApp Integration',
        'Full SEO Optimization',
        'Google Analytics & Search Console',
        'Blog / News Section',
        'Gallery / Portfolio Section',
        '6 Months Support',
        'Free Deployment',
        'Unlimited Revisions',
      ],
      notIncluded: [],
      cta: 'Get Premium Plan',
      color: '#f59e0b',
      popular: false,
    },
  ]

  return (
    <section id="pricing">
      <div className="grid-bg" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="text-center" style={{ marginBottom: 60 }}>
          <div className="section-tag">Pricing Plans</div>
          <h2 className="section-title">Simple, Transparent<br /><span className="gradient-text">Pricing</span></h2>
          <div className="divider divider-center" />
          <p className="section-subtitle">No hidden charges. No surprises. Pick the plan that fits your business and budget.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, alignItems: 'start' }}>
          {plans.map(plan => (
            <div key={plan.name} className="card" style={{
              padding: 28, position: 'relative', overflow: 'hidden',
              ...(plan.popular ? {
                border: `1px solid ${plan.color}50`,
                background: `linear-gradient(160deg, ${plan.color}08, var(--bg-card) 60%)`,
              } : {}),
            }}>
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: 0, left: 0, right: 0,
                  background: `linear-gradient(90deg, ${plan.color}, ${plan.color}80)`,
                  height: 2,
                }} />
              )}
              {plan.popular && (
                <div style={{
                  position: 'absolute', top: 16, right: 16,
                  background: plan.color, color: 'white',
                  fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 100,
                  letterSpacing: '0.05em',
                }}>POPULAR</div>
              )}

              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: `${plan.color}18`, border: `1px solid ${plan.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: plan.color, marginBottom: 20,
              }}>{plan.icon}</div>

              <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4 }}>{plan.name}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 800, marginBottom: 4, color: plan.popular ? plan.color : 'var(--text-primary)' }}>
                {plan.price}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 20 }}>One-time payment</div>
              <p style={{ color: 'var(--text-secondary)', fontSize: 13, lineHeight: 1.6, marginBottom: 24 }}>{plan.desc}</p>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: 20, marginBottom: 24 }}>
                {plan.features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <Check size={15} style={{ color: '#22c55e', flexShrink: 0 }} />
                    <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{f}</span>
                  </div>
                ))}
                {plan.notIncluded.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 15, height: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <div style={{ width: 8, height: 1.5, background: 'var(--text-muted)', borderRadius: 1 }} />
                    </div>
                    <span style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'line-through' }}>{f}</span>
                  </div>
                ))}
              </div>

              <a href={`https://wa.me/918810230538?text=Hi%20Varun%2C%20I%27m%20interested%20in%20the%20${plan.name}%20Plan%20at%20${plan.price}`}
                target="_blank" rel="noopener noreferrer" className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
                style={{ width: '100%', justifyContent: 'center', ...(plan.popular ? { background: plan.color, boxShadow: `0 0 25px ${plan.color}40` } : {}) }}>
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: 13, marginTop: 32 }}>
          Not sure which plan? <a href="https://wa.me/918810230538" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue-light)', textDecoration: 'none' }}>Chat with me on WhatsApp</a> and I'll help you choose.
        </p>
      </div>
      <style>{`
        @media (max-width: 900px) {
          #pricing .container > div:nth-child(3) { grid-template-columns: 1fr !important; max-width: 400px; margin: 0 auto; }
        }
      `}</style>
    </section>
  )
}
