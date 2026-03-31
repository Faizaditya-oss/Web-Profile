import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import Greeting from '../components/Greeting'

/* ── Fade-in on scroll ── */
function useFadeIn(threshold = 0.15) {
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

/* ── Animated counter ── */
function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const [ref, visible] = useFadeIn(0.3)
  useEffect(() => {
    if (!visible) return
    let start = 0
    const step = Math.ceil(target / 60)
    const id = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(id) }
      else setCount(start)
    }, 16)
    return () => clearInterval(id)
  }, [visible, target])
  return <span ref={ref}>{count}{suffix}</span>
}

const services = [
  { icon: '⬡', title: 'Cloud Infrastructure', desc: 'Skalabilitas tanpa batas dengan arsitektur cloud modern yang aman dan andal.' },
  { icon: '◈', title: 'AI & Data Analytics', desc: 'Ubah data mentah menjadi keputusan bisnis cerdas dengan platform AI kami.' },
  { icon: '◎', title: 'Cybersecurity', desc: 'Proteksi end-to-end untuk aset digital perusahaan Anda, 24/7.' },
  { icon: '⬟', title: 'Software Development', desc: 'Aplikasi web & mobile berkualitas enterprise, dibangun cepat dan tepat.' },
]

const teamPreview = [
  { name: 'Arya Pratama', role: 'Chief Executive Officer' },
  { name: 'Sinta Dewi', role: 'Head of Engineering' },
  { name: 'Reza Mahendra', role: 'Lead Designer' },
]

export default function HomePage() {
  const [servRef, servVisible] = useFadeIn()
  const [statsRef, statsVisible] = useFadeIn()
  const [teamRef, teamVisible] = useFadeIn()

  return (
    <div className="page">

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="grid-overlay" />
        </div>

        <div className="hero-content">
          <div className="hero-badge">✦ Inovasi Teknologi Terdepan</div>
          <h1 className="hero-title">
            Kami Membangun<br />
            <span className="hero-highlight">Masa Depan Digital</span><br />
            Bersama Anda
          </h1>
          <p className="hero-sub">
            Nexora adalah mitra teknologi yang membantu perusahaan Anda bertransformasi
            secara digital — dari infrastruktur cloud hingga kecerdasan buatan.
          </p>
          <div className="hero-actions">
            <Link to="/services" className="btn-primary">Lihat Layanan</Link>
            <Link to="/contact" className="btn-ghost">Hubungi Kami →</Link>
          </div>
        </div>

        <div className="hero-scroll-hint" aria-hidden="true">
          <div className="scroll-line" />
          <span>Scroll</span>
        </div>
      </section>

      {/* ── STATS ── */}
      <div
        ref={statsRef}
        className="stats-section"
        style={{
          opacity: statsVisible ? 1 : 0,
          transform: statsVisible ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        {[
          { label: 'Klien Aktif', target: 120, suffix: '+' },
          { label: 'Proyek Selesai', target: 340, suffix: '+' },
          { label: 'Tahun Pengalaman', target: 8, suffix: '' },
          { label: 'Tim Ahli', target: 45, suffix: '+' },
        ].map(({ label, target, suffix }) => (
          <div className="stat-item" key={label}>
            <span className="stat-value"><Counter target={target} suffix={suffix} /></span>
            <span className="stat-label">{label}</span>
          </div>
        ))}
      </div>

      {/* ── SERVICES PREVIEW ── */}
      <section
        className="services-section"
        ref={servRef}
        style={{
          opacity: servVisible ? 1 : 0,
          transform: servVisible ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <div className="section-center">
          <span className="section-tag">Layanan Kami</span>
          <h2 className="section-title">Solusi Teknologi<br />untuk Setiap Skala</h2>
          <p className="section-sub">
            Dari startup hingga enterprise, kami hadir dengan solusi yang tepat.
          </p>
        </div>
        <div className="services-grid">
          {services.map(({ icon, title, desc }) => (
            <div className="service-card" key={title}>
              <span className="service-icon">{icon}</span>
              <h3 className="service-title">{title}</h3>
              <p className="service-desc">{desc}</p>
              <div className="service-arrow">→</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 52 }}>
          <Link to="/services" className="btn-ghost">Lihat Semua Layanan →</Link>
        </div>
      </section>

      {/* ── TEAM PREVIEW ── */}
      <section
        className="team-section"
        ref={teamRef}
        style={{
          opacity: teamVisible ? 1 : 0,
          transform: teamVisible ? 'translateY(0)' : 'translateY(32px)',
          transition: 'opacity 0.8s ease, transform 0.8s ease',
        }}
      >
        <div className="section-center">
          <span className="section-tag">Tim Kami</span>
          <h2 className="section-title">Dipimpin oleh<br />Para Ahlinya</h2>
        </div>
        <div className="team-grid">
          {teamPreview.map(({ name, role }, i) => (
            <Greeting key={name} name={name} role={role} delay={i * 150} />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 52 }}>
          <Link to="/team" className="btn-ghost">Kenali Seluruh Tim →</Link>
        </div>
      </section>

      {/* ── CTA STRIP ── */}
      <section style={{
        background: 'linear-gradient(135deg, rgba(201,168,76,0.12) 0%, rgba(76,94,201,0.08) 100%)',
        borderTop: '1px solid var(--border)',
        borderBottom: '1px solid var(--border)',
        padding: '80px 28px',
        textAlign: 'center',
      }}>
        <span className="section-tag">Mulai Sekarang</span>
        <h2 className="section-title" style={{ marginBottom: 16 }}>
          Siap Bertransformasi<br />Digital?
        </h2>
        <p className="section-sub" style={{ marginBottom: 40 }}>
          Konsultasikan kebutuhan teknologi Anda bersama tim ahli Nexora. Gratis.
        </p>
        <Link to="/contact" className="btn-primary">Jadwalkan Konsultasi</Link>
      </section>

    </div>
  )
}
