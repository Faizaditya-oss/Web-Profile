import { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function useFadeIn(threshold = 0.12) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

const services = [
  {
    icon: '☁️',
    tag: '01',
    title: 'Cloud Infrastructure',
    short: 'Skalabilitas tanpa batas, keamanan tanpa kompromi.',
    desc: 'Kami merancang, membangun, dan mengelola infrastruktur cloud yang andal menggunakan AWS, Google Cloud, dan Azure. Solusi kami mencakup migrasi data, auto-scaling, disaster recovery, hingga monitoring real-time.',
    features: ['Multi-cloud & hybrid cloud', 'Auto-scaling & load balancing', 'Disaster recovery & backup', '99.9% uptime SLA'],
  },
  {
    icon: '🤖',
    tag: '02',
    title: 'AI & Data Analytics',
    short: 'Data Anda, keputusan lebih cerdas.',
    desc: 'Platform AI dan analitik kami membantu bisnis memahami data secara mendalam — dari prediksi permintaan, segmentasi pelanggan, hingga otomasi proses bisnis berbasis machine learning.',
    features: ['Machine learning & predictive analytics', 'NLP & computer vision', 'Dashboard BI real-time', 'Data pipeline & ETL'],
  },
  {
    icon: '🔐',
    tag: '03',
    title: 'Cybersecurity',
    short: 'Proteksi menyeluruh untuk aset digital Anda.',
    desc: 'Keamanan bukan tambahan — itu fondasi. Tim security kami menyediakan audit keamanan, penetration testing, SIEM, dan monitoring ancaman 24/7 untuk melindungi bisnis Anda dari ancaman siber modern.',
    features: ['Penetration testing & audit', 'SOC & SIEM monitoring 24/7', 'Zero-trust architecture', 'Compliance (ISO 27001, PDP)'],
  },
  {
    icon: '💻',
    tag: '04',
    title: 'Software Development',
    short: 'Kode bersih, produk berkualitas, delivered on time.',
    desc: 'Dari web app hingga aplikasi mobile, kami membangun perangkat lunak yang skalabel dan maintainable menggunakan stack modern. Agile methodology memastikan Anda selalu update dengan progres proyek.',
    features: ['Web & mobile app development', 'API design & integration', 'UI/UX design & prototyping', 'QA & automated testing'],
  },
  {
    icon: '🌐',
    tag: '05',
    title: 'Digital Transformation Consulting',
    short: 'Strategi yang tepat untuk perjalanan digital Anda.',
    desc: 'Kami tidak hanya membangun teknologi — kami membantu Anda memahami mengapa dan bagaimana. Konsultan kami akan merancang roadmap transformasi digital yang sesuai dengan visi dan anggaran perusahaan.',
    features: ['Digital maturity assessment', 'Technology roadmap', 'Change management', 'ROI measurement framework'],
  },
  {
    icon: '⚙️',
    tag: '06',
    title: 'Managed IT Services',
    short: 'Serahkan IT-nya pada kami, fokus pada bisnis Anda.',
    desc: 'Layanan managed IT kami mencakup helpdesk, pemeliharaan server, patch management, dan monitoring proaktif. Anda cukup fokus berkembang — sisanya kami urus.',
    features: ['24/7 helpdesk support', 'Proactive monitoring & alerting', 'Patch & update management', 'SLA-backed response time'],
  },
]

export default function ServicePage() {
  const [heroRef, heroVisible] = useFadeIn(0.1)
  const [gridRef, gridVisible] = useFadeIn(0.05)

  return (
    <div className="page">

      {/* ── PAGE HERO ── */}
      <section
        ref={heroRef}
        style={{
          padding: 'calc(var(--nav-h) + 80px) 28px 100px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.9s ease, transform 0.9s ease',
        }}
      >
        <div className="hero-bg">
          <div className="orb orb-2" style={{ opacity: 0.12 }} />
          <div className="grid-overlay" />
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-tag">Layanan</span>
          <h1 className="hero-title" style={{ fontSize: 'clamp(40px,7vw,78px)' }}>
            Solusi Lengkap untuk<br />
            <span className="hero-highlight">Transformasi Digital</span>
          </h1>
          <p className="hero-sub" style={{ maxWidth: 560, margin: '0 auto' }}>
            Enam layanan unggulan yang saling terintegrasi, dirancang untuk mendorong
            pertumbuhan bisnis Anda di era digital.
          </p>
        </div>
      </section>

      {/* ── SERVICES DETAIL ── */}
      <section
        ref={gridRef}
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '40px 28px 120px',
          display: 'flex',
          flexDirection: 'column',
          gap: 60,
          opacity: gridVisible ? 1 : 0,
          transition: 'opacity 0.8s ease',
        }}
      >
        {services.map(({ icon, tag, title, short, desc, features }, i) => (
          <div
            key={tag}
            style={{
              display: 'grid',
              gridTemplateColumns: i % 2 === 0 ? '1fr 1fr' : '1fr 1fr',
              gap: 60,
              alignItems: 'center',
              direction: i % 2 !== 0 ? 'rtl' : 'ltr',
              opacity: gridVisible ? 1 : 0,
              transform: gridVisible ? 'translateY(0)' : 'translateY(24px)',
              transition: `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s`,
            }}
          >
            {/* Visual side */}
            <div
              style={{
                direction: 'ltr',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '60px 40px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 12,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div style={{
                position: 'absolute', top: 20, right: 24,
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 80, fontWeight: 700,
                color: 'rgba(201,168,76,0.06)',
                lineHeight: 1,
              }}>{tag}</div>
              <div style={{ fontSize: 52, marginBottom: 8 }}>{icon}</div>
              <h3 style={{
                fontFamily: 'Cormorant Garamond, serif',
                fontSize: 'clamp(24px, 3vw, 32px)',
                fontWeight: 700,
                color: 'var(--white)',
                margin: 0,
              }}>{title}</h3>
              <p style={{ fontSize: 15, color: 'var(--accent)', fontWeight: 500, margin: 0 }}>{short}</p>
            </div>

            {/* Text side */}
            <div style={{ direction: 'ltr' }}>
              <p style={{
                fontSize: 16,
                color: 'var(--muted)',
                lineHeight: 1.8,
                fontWeight: 300,
                marginBottom: 32,
              }}>{desc}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {features.map(f => (
                  <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{
                      width: 20, height: 20,
                      borderRadius: '50%',
                      background: 'rgba(201,168,76,0.15)',
                      border: '1px solid rgba(201,168,76,0.3)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11, color: 'var(--accent)', flexShrink: 0,
                    }}>✓</span>
                    <span style={{ fontSize: 14, color: 'var(--text)' }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* ── CTA ── */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(201,168,76,0.1) 0%, rgba(76,94,201,0.07) 100%)',
        borderTop: '1px solid var(--border)',
        padding: '80px 28px',
        textAlign: 'center',
      }}>
        <span className="section-tag">Konsultasi Gratis</span>
        <h2 className="section-title" style={{ marginBottom: 16 }}>Tidak Yakin Mulai dari Mana?</h2>
        <p className="section-sub" style={{ marginBottom: 40 }}>
          Ceritakan tantangan bisnis Anda. Tim kami akan membantu menemukan solusi yang paling tepat.
        </p>
        <Link to="/contact" className="btn-primary">Hubungi Kami Sekarang</Link>
      </section>

    </div>
  )
}
