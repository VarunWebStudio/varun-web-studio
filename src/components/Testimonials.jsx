import { Star, Quote } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rajesh Sharma',
      business: 'FitLife Gym, Delhi',
      rating: 5,
      text: 'Varun built our gym website in just 5 days! It looks absolutely professional and our online inquiries have increased significantly. The WhatsApp button he added has been a game changer for us.',
      emoji: '💪',
    },
    {
      name: 'Priya Mehta',
      business: 'Glamour Salon, Noida',
      rating: 5,
      text: 'I was worried about having a website since I know nothing about technology. Varun made it so easy! He guided me through everything and the website looks exactly like I imagined. Highly recommend!',
      emoji: '✂️',
    },
    {
      name: 'Amit Gupta',
      business: 'Gupta Coaching Centre, Gurgaon',
      rating: 5,
      text: 'Excellent work by Varun! Our coaching institute now has a very professional website with all our courses and batch details. Parents trust us more now because of our online presence. Great value for money.',
      emoji: '📚',
    },
    {
      name: 'Sunita Agarwal',
      business: 'Spice Garden Restaurant, Faridabad',
      rating: 5,
      text: 'Our restaurant website looks stunning! The digital menu and photo gallery are exactly what we needed. Many customers have told us they found us online and the website impressed them. Thank you Varun!',
      emoji: '🍽️',
    },
    {
      name: 'Deepak Verma',
      business: 'Verma Electronics, Delhi',
      rating: 5,
      text: 'Very professional and responsive. Varun understood our requirements perfectly and delivered a clean, fast website. He was always available on WhatsApp to answer our questions. Will definitely work again!',
      emoji: '⚡',
    },
    {
      name: 'Neha Singh',
      business: 'NestHome Interior Design, Gurgaon',
      rating: 5,
      text: 'I\'m extremely happy with the portfolio website Varun created for my interior design business. It perfectly showcases my projects and has helped me get more enquiries. The pricing is very fair!',
      emoji: '🏠',
    },
  ]

  return (
    <section id="testimonials">
      <div className="grid-bg" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="text-center" style={{ marginBottom: 60 }}>
          <div className="section-tag">Client Reviews</div>
          <h2 className="section-title">What Clients Say<br /><span className="gradient-text">About My Work</span></h2>
          <div className="divider divider-center" />
          <p className="section-subtitle">Real feedback from real business owners who trusted me with their website.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
          {testimonials.map((t, i) => (
            <div key={t.name} className="card" style={{ padding: 28, position: 'relative' }}>
              {/* Quote icon */}
              <div style={{
                position: 'absolute', top: 20, right: 20,
                color: 'var(--blue)', opacity: 0.15,
              }}>
                <Quote size={36} fill="currentColor" />
              </div>

              {/* Stars */}
              <div style={{ display: 'flex', gap: 3, marginBottom: 16 }}>
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={15} fill="#f59e0b" stroke="none" />
                ))}
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: 14, lineHeight: 1.75, marginBottom: 24, fontStyle: 'italic' }}>
                "{t.text}"
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: 12, borderTop: '1px solid var(--border)', paddingTop: 16 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: 'var(--blue-glow)', border: '1px solid var(--border)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22, flexShrink: 0,
                }}>{t.emoji}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>{t.name}</div>
                  <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>{t.business}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          #testimonials .container > div:last-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          #testimonials .container > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
