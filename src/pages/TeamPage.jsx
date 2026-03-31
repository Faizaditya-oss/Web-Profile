import { useRef, useEffect, useState } from 'react'
import Greeting from '../components/Greeting'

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

const team = [
  { name: 'Arya Pratama',    role: 'Chief Executive Officer',     dept: 'Leadership' },
  { name: 'Sinta Dewi',      role: 'Head of Engineering',         dept: 'Engineering' },
  { name: 'Reza Mahendra',   role: 'Lead UI/UX Designer',         dept: 'Design' },
  { name: 'Fajar Nugroho',   role: 'Cloud Architect',             dept: 'Engineering' },
  { name: 'Laila Kusuma',    role: 'AI & Data Scientist',         dept: 'AI & Analytics' },
  { name: 'Bima Santoso',    role: 'Cybersecurity Lead',          dept: 'Security' },
  { name: 'Nadya Rahayu',    role: 'Project Manager',             dept: 'Operations' },
  { name: 'Dimas Andika',    role: 'Full Stack Engineer',         dept: 'Engineering' },
  { name: 'Citra Wulandari', role: 'Business Development',        dept: 'Growth' },
  { name: 'Hendra Wijaya',   role: 'DevOps Engineer',             dept: 'Engineering' },
  { name: 'Putri Amalia',    role: 'UX Researcher',               dept: 'Design' },
  { name: 'Galih Saputra',   role: 'Backend Engineer',            dept: 'Engineering' },
]

const depts = ['Semua', ...Array.from(new Set(team.map(t => t.dept)))]

export default function TeamPage() {
  const [heroRef, heroVisible] = useFadeIn(0.1)
  const [gridRef, gridVisible] = useFadeIn(0.05)
  const [active, setActive] = useState('Semua')

  const filtered = active === 'Semua' ? team : team.filter(t => t.dept === active)

  return (
    <div className="page">

      {/* ── PAGE HERO ── */}
      <section
        ref={heroRef}
        style={{
          padding: 'calc(var(--nav-h) + 80px) 28px 80px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          opacity: heroVisible ? 1 : 0,
          transform: heroVisible ? 'translateY(0)' : 'translateY(28px)',
          transition: 'opacity 0.9s ease, transform 0.9s ease',
        }}
      >
        <div className="hero-bg">
          <div className="orb orb-1" style={{ opacity: 0.1 }} />
          <div className="grid-overlay" />
        </div>
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span className="section-tag">Tim Kami</span>
          <h1 className="hero-title" style={{ fontSize: 'clamp(40px,7vw,78px)' }}>
            Orang-orang di Balik<br />
            <span className="hero-highlight">Nexora</span>
          </h1>
          <p className="hero-sub" style={{ maxWidth: 540, margin: '0 auto' }}>
            Kami adalah tim multidisiplin yang bersemangat membangun solusi teknologi
            berdampak nyata bagi bisnis Indonesia dan dunia.
          </p>
        </div>
      </section>

      {/* ── FILTER TABS ── */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        gap: 10,
        padding: '0 28px 60px',
      }}>
        {depts.map(d => (
          <button
            key={d}
            onClick={() => setActive(d)}
            style={{
              background: active === d ? 'var(--accent)' : 'var(--surface)',
              color: active === d ? '#0a0a0f' : 'var(--muted)',
              border: '1px solid',
              borderColor: active === d ? 'var(--accent)' : 'var(--border)',
              borderRadius: 100,
              padding: '8px 20px',
              fontSize: 13,
              fontWeight: 600,
              cursor: 'pointer',
              fontFamily: 'DM Sans, sans-serif',
              transition: 'all 0.2s',
            }}
          >
            {d}
          </button>
        ))}
      </div>

      {/* ── TEAM GRID ── */}
      <section
        ref={gridRef}
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 28px 120px',
          opacity: gridVisible ? 1 : 0,
          transition: 'opacity 0.7s ease',
        }}
      >
        <div className="team-grid">
          {filtered.map(({ name, role, dept }, i) => (
            <div key={name} style={{
              opacity: gridVisible ? 1 : 0,
              transform: gridVisible ? 'translateY(0)' : 'translateY(20px)',
              transition: `opacity 0.5s ease ${i * 0.05}s, transform 0.5s ease ${i * 0.05}s`,
            }}>
              <Greeting name={name} role={role} delay={i * 60} />
              <div style={{
                marginTop: 6,
                paddingLeft: 24,
              }}>
                <span style={{
                  display: 'inline-block',
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 1,
                  textTransform: 'uppercase',
                  color: 'var(--accent)',
                  background: 'rgba(201,168,76,0.08)',
                  border: '1px solid rgba(201,168,76,0.2)',
                  borderRadius: 100,
                  padding: '3px 10px',
                }}>{dept}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── JOIN US ── */}
      <section style={{
        background: 'var(--bg-2)',
        borderTop: '1px solid var(--border)',
        padding: '80px 28px',
        textAlign: 'center',
      }}>
        <span className="section-tag">Karier</span>
        <h2 className="section-title" style={{ marginBottom: 16 }}>Bergabunglah dengan Kami</h2>
        <p className="section-sub" style={{ marginBottom: 40 }}>
          Kami selalu mencari talenta hebat yang ingin membangun sesuatu yang bermakna.
          Apakah itu kamu?
        </p>
        <a
          href="mailto:career@nexora.id"
          className="btn-primary"
          style={{ display: 'inline-block', textDecoration: 'none' }}
        >
          Lihat Posisi Terbuka →
        </a>
      </section>

    </div>
  )
}
