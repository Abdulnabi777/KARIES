import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FORM_URL } from '../config'
import { PILLARS, INITIATIVES, SERVICES, STATS, MARQUEE, AUDIENCE, PATHWAY } from '../data'
import { Reveal, SectionHead, Marquee, Stat, FeatureCard, JoinCTA, Wave } from '../components/Common'
import Icon from '../components/Icon'

const TABS = ['All', 'Education', 'Sports', 'Corporate & CSR']

const SLIDES = [
  {
    id: 'first-run',
    image: '/first-run.jpg',
    pillIcon: 'runner',
    pillText: "New Year's First Run 2027 · Bangalore",
    title: 'First Run for Empowerment',
    subtitle: 'Run • Stay Healthy • Build a Stronger You',
    text: '10K & 5K competitive runs with 1st & 2nd cash prizes for all age groups. Scheduled on 10 January 2027 in Bangalore.',
    primaryBtn: { label: 'Register Now', href: FORM_URL, icon: 'arrow' },
    secondaryBtn: { label: 'Event Details', href: '#programs' },
  },
  {
    id: 'hero',
    video: '/hero-video.mp4',
    pillIcon: 'star',
    pillText: 'Academic · Sports · Athletics',
    title: 'Empowering Knowledge, Innovation, and Sportsmanship',
    text: 'Creating meaningful platforms for learning, collaboration, participation, conduction and growth across Academic, Sports and Athletic fields. Reviving physical activities and conventional learning to bring back healthy, glorious practices.',
    primaryBtn: { label: 'Contact Us', href: FORM_URL, icon: 'arrow' },
    secondaryBtn: { label: 'Explore Programs', href: '#programs' },
  },
  {
    id: 'education',
    video: '/education-video.mp4',
    pillIcon: 'cap',
    pillText: 'Higher Education · Conferences · Research',
    title: 'Advancing Academic Excellence and Global Learning',
    text: 'Bridging academia and industry through national & international conferences, student seminars, technical training, and journal publications. Empowering learners and faculty to innovate, publish, and lead.',
    primaryBtn: { label: 'Explore Education', to: '/education', icon: 'arrow' },
    secondaryBtn: { label: 'Our Initiatives', href: '#programs' },
  },
  {
    id: 'sports',
    video: '/sports-video.mp4',
    pillIcon: 'trophy',
    pillText: 'Sports · Games · Athletics',
    title: 'Empowering Sports and Games at KAR IES',
    text: 'Bringing back the glory of physical presence in games and sports. Meritorious sportspersons are identified, trained and sponsored to compete at State, National and International levels.',
    primaryBtn: { label: 'Explore Sports', to: '/sports', icon: 'arrow' },
    secondaryBtn: { label: 'Our Initiatives', href: '#programs' },
  },
]

function Hero() {
  const [current, setCurrent] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [timeLeft, setTimeLeft] = useState({
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
  })

  const nextSlide = () => setCurrent((c) => (c + 1) % SLIDES.length)
  const prevSlide = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length)

  useEffect(() => {
    // Target: 10 January 2027 06:00:00 AM IST
    const targetDate = new Date('2027-01-10T06:00:00+05:30').getTime()

    const updateTimer = () => {
      const now = new Date().getTime()
      const diff = targetDate - now

      if (diff <= 0) {
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' })
        return
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setTimeLeft({
        days: String(days).padStart(2, '0'),
        hours: String(hours).padStart(2, '0'),
        minutes: String(minutes).padStart(2, '0'),
        seconds: String(seconds).padStart(2, '0'),
      })
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % SLIDES.length)
    }, 8000)
    return () => clearInterval(timer)
  }, [isPaused])

  const slide = SLIDES[current]

  return (
    <section
      className="hero hero-with-video"
      id="home"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {SLIDES.map((s, i) => (
        s.video ? (
          <video
            key={s.id}
            className={`hero-video ${current === i ? 'hero-video-active' : ''}`}
            autoPlay
            loop
            muted
            playsInline
          >
            <source src={s.video} type="video/mp4" />
          </video>
        ) : (
          <img
            key={s.id}
            src={s.image}
            alt={s.title}
            className={`hero-video hero-image ${current === i ? 'hero-video-active' : ''}`}
          />
        )
      ))}

      <div className={`hero-video-overlay ${slide.id === 'first-run' ? 'hero-overlay-first-run' : ''}`} />

      <button
        type="button"
        className="hero-nav-arrow hero-nav-prev"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <Icon name="chevronLeft" size={26} />
      </button>

      <button
        type="button"
        className="hero-nav-arrow hero-nav-next"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <Icon name="chevronRight" size={26} />
      </button>

      <div className="container hero-inner hero-center">
        {slide.id === 'first-run' ? (
          <div className="hero-slide-copy hero-first-run-slide" key="first-run">
            <span className="pill">
              <Icon name="runner" size={14} /> {slide.pillText}
            </span>
            <div className="first-run-badge hero-first-run-badge">
              <span className="badge-tag">NEW YEAR&apos;S</span>
              <h1 className="first-run-title hero-slide-title">
                FIRST RUN
                <span className="first-run-subtitle">FOR EMPOWERMENT</span>
              </h1>
            </div>
            <p className="first-run-tagline">
              Run • Stay Healthy • Build a Stronger You
            </p>

            {/* Countdown Clock */}
            <div className="first-run-countdown">
              <div className="countdown-icon">
                <Icon name="clock" size={24} />
              </div>
              <div className="countdown-grid">
                <div className="countdown-unit">
                  <span className="unit-value">{timeLeft.days}</span>
                  <span className="unit-label">Days</span>
                </div>
                <div className="countdown-separator">:</div>
                <div className="countdown-unit">
                  <span className="unit-value">{timeLeft.hours}</span>
                  <span className="unit-label">Hours</span>
                </div>
                <div className="countdown-separator">:</div>
                <div className="countdown-unit">
                  <span className="unit-value">{timeLeft.minutes}</span>
                  <span className="unit-label">Minutes</span>
                </div>
                <div className="countdown-separator">:</div>
                <div className="countdown-unit">
                  <span className="unit-value">{timeLeft.seconds}</span>
                  <span className="unit-label">Seconds</span>
                </div>
              </div>
            </div>

            {/* Event Highlights */}
            <div className="first-run-highlights">
              <div className="highlight-pill">
                <span className="highlight-icon"><Icon name="runner" size={20} /></span>
                <div>
                  <strong>10K</strong>
                  <small>RUN</small>
                </div>
              </div>
              <div className="highlight-pill">
                <span className="highlight-icon"><Icon name="runner" size={20} /></span>
                <div>
                  <strong>5K</strong>
                  <small>RUN</small>
                </div>
              </div>
              <div className="highlight-pill highlight-prizes">
                <span className="highlight-icon trophy-color"><Icon name="trophy" size={20} /></span>
                <div>
                  <strong>FIRST & SECOND PRIZES</strong>
                  <small>FOR ALL AGE GROUPS</small>
                </div>
              </div>
            </div>

            {/* Meta Row & Action */}
            <div className="first-run-meta-row">
              <a
                className="btn first-run-register-btn"
                href={FORM_URL}
                target="_blank"
                rel="noreferrer"
              >
                REGISTER NOW <Icon name="arrow" size={18} />
              </a>
              <div className="first-run-event-info">
                <div className="info-chip">
                  <Icon name="calendar" size={16} />
                  <span>10 JANUARY 2027</span>
                </div>
                <div className="info-chip">
                  <Icon name="pin" size={16} />
                  <span>BANGALORE</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="hero-copy hero-slide-copy" key={current}>
            <span className="pill"><Icon name={slide.pillIcon} size={14} /> {slide.pillText}</span>
            <h1>{slide.title}</h1>
            <p>{slide.text}</p>
            <div className="hero-actions">
              {slide.primaryBtn.to ? (
                <Link className="btn btn-light" to={slide.primaryBtn.to}>
                  {slide.primaryBtn.label} <Icon name="arrow" size={18} />
                </Link>
              ) : (
                <a className="btn btn-light" href={slide.primaryBtn.href}>
                  {slide.primaryBtn.label} <Icon name="arrow" size={18} />
                </a>
              )}
              {slide.secondaryBtn.to ? (
                <Link className="btn btn-ghost" to={slide.secondaryBtn.to}>
                  {slide.secondaryBtn.label}
                </Link>
              ) : (
                <a className="btn btn-ghost" href={slide.secondaryBtn.href}>
                  {slide.secondaryBtn.label}
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="hero-dots" role="tablist" aria-label="Hero slide navigation">
        {SLIDES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className={`hero-dot ${current === i ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}: ${s.pillText}`}
          />
        ))}
      </div>

      <Wave />
    </section>
  )
}

function Initiatives() {
  const [tab, setTab] = useState('All')
  const list = tab === 'All' ? INITIATIVES : INITIATIVES.filter((i) => i.cat === tab)
  return (
    <section className="section" id="programs">
      <div className="container">
        <SectionHead
          title="Our Signature Initiatives"
          text="Discover the most valued services at KAR IES, designed to enrich learning and foster excellence in Academic, Games and Sports domains."
        />
        <div className="tabs" role="tablist" aria-label="Filter initiatives">
          {TABS.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? 'active' : ''} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
        <ul className="initiatives" key={tab}>
          {list.map((it, i) => (
            <li key={it.text} style={{ '--i': i }}>
              <span className="icon-bubble sm"><Icon name={it.icon} size={20} /></span>
              <div>
                <small>{it.cat}</small>
                <p>{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function MarathonFeature() {
  return (
    <section className="section">
      <div className="container two-col">
        <Reveal>
          <img src="/marathon.jpg" alt="City Marathons" className="feature-banner-img" />
        </Reveal>
        <Reveal delay={120}>
          <span className="pill pill-tint"><Icon name="activity" size={16} /> Flagship Sports Initiative</span>
          <h2 className="h2">City Marathons in Bengaluru & Hyderabad</h2>
          <p className="lead">
            Bringing communities, colleges, and corporates together through professionally organized city marathons.
            Encouraging active, healthy lifestyles while recognizing exceptional athletic talent with cash prizes and national recognition.
          </p>
          <ul className="ticks">
            <li><Icon name="check" size={18} />State, National and International qualification stages</li>
            <li><Icon name="check" size={18} />Corporate Social Responsibility (CSR) participation and sponsorships</li>
            <li><Icon name="check" size={18} />Grassroots talent identification in rural and urban institutions</li>
          </ul>
          <Link className="btn btn-primary" to="/sports">Explore sports & marathons <Icon name="arrow" size={18} /></Link>
        </Reveal>
      </div>
    </section>
  )
}

function Split() {
  return (
    <section className="section tinted">
      <div className="container split-grid">
        <Reveal className="split-card">
          <img src="/education-hero.jpg" alt="Education" className="split-card-img" />
          <h3>Education & Academic Growth</h3>
          <p>Conferences, training, journals, library networks and institutional tie-ups that connect academia with industry.</p>
          <Link className="link-arrow" to="/education">Explore education <Icon name="arrow" size={18} /></Link>
        </Reveal>
        <Reveal delay={120} className="split-card">
          <img src="/sports-hero.jpg" alt="Sports & Games" className="split-card-img" />
          <h3>Sports & Athletic Excellence</h3>
          <p>Corporate tournaments, championships and a clear pathway for rural and budding talent to reach the podium.</p>
          <Link className="link-arrow" to="/sports">Explore sports <Icon name="arrow" size={18} /></Link>
        </Reveal>
      </div>
    </section>
  )
}

function Pathway() {
  return (
    <section className="section">
      <div className="container">
        <SectionHead center title="From hidden talent to the podium" text="A simple four-step pathway for every young sportsperson we meet." />
        <div className="pathway">
          {PATHWAY.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} className="step">
              <span className="icon-bubble lg"><Icon name={s.icon} size={28} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={MARQUEE} />

      <section className="container pillars">
        {PILLARS.map((p, i) => (
          <Reveal key={p.title} delay={i * 120} as="article" className="card pillar">
            {p.image && (
              <div className="pillar-img-wrap">
                <img src={p.image} alt={p.title} className="pillar-img" />
              </div>
            )}
            <div className="pillar-body">
              <span className="icon-bubble"><Icon name={p.icon} size={24} /></span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
              <Link className="link-arrow" to={p.to}>Learn more <Icon name="arrow" size={18} /></Link>
            </div>
          </Reveal>
        ))}
      </section>

      <section className="stats">
        <div className="container stats-grid">
          {STATS.map((s) => <Stat key={s.label} {...s} />)}
        </div>
      </section>

      <Initiatives />
      <MarathonFeature />
      <Split />
      <Pathway />

      <section className="section tinted">
        <div className="container">
          <SectionHead center title="Be in Demand with Our Professional Services" text="Explore our core initiatives designed to empower, educate, and inspire institutions, professionals, and students." />
          <div className="grid grid-5">
            {SERVICES.map((s, i) => <FeatureCard key={s.title} {...s} delay={i * 90} />)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead center title="Who we work with" text="Programs shaped around the people who take part in them." />
          <div className="audience">
            {AUDIENCE.map((a, i) => (
              <Reveal key={a.title} delay={i * 80} className="aud">
                <span className="icon-bubble"><Icon name={a.icon} size={24} /></span>
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <JoinCTA />
    </>
  )
}
