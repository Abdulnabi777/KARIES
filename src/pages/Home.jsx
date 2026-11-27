import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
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
    primaryBtn: { label: 'Register Now', to: '/register', icon: 'arrow' },
    secondaryBtn: { label: 'Event Details', href: '#programs' },
  },
  {
    id: 'hero',
    video: '/hero-video.mp4',
    pillIcon: 'star',
    pillText: 'Academic · Sports · Athletics',
    title: 'Empowering Knowledge, Innovation, and Sportsmanship',
    text: 'Creating meaningful platforms for learning, collaboration, participation, conduction and growth across Academic, Sports and Athletic fields. Reviving physical activities and conventional learning to bring back healthy, glorious practices.',
    primaryBtn: { label: 'Contact Us', to: '/contact', icon: 'arrow' },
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
      className={`hero hero-with-video ${slide.id === 'first-run' ? 'hero-first-run-active' : ''}`}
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
              <Link
                className="btn first-run-register-btn"
                to="/register"
              >
                REGISTER NOW <Icon name="arrow" size={18} />
              </Link>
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

  const categoryHighlights = {
    All: {
      tag: 'Integrated Ecosystem',
      headline: 'Empowering India across Academic, Sports & CSR Domains',
      stats: '9+ Active Programs · State & National Impact',
    },
    Education: {
      tag: 'Academic Rigor',
      headline: 'Bridging Academia & Industry with Global Standards',
      stats: 'Conferences · Free Seminars · Technical Workshops',
    },
    Sports: {
      tag: 'Athletic Excellence',
      headline: 'From Rural Grassroots to State, National & Global Podiums',
      stats: 'City Marathons · Talent Hunts · Cash Prize Competitions',
    },
    'Corporate & CSR': {
      tag: 'Corporate Social Responsibility',
      headline: 'Transparent CSR Employee Welfare & Grant Models',
      stats: 'Professional Tournaments · Social Impact Sponsorships',
    },
  }

  const highlight = categoryHighlights[tab] || categoryHighlights['All']

  return (
    <section className="section initiatives-section" id="programs">
      <div className="container">
        <div className="initiatives-header-wrap">
          <SectionHead
            center
            title="Our Signature Initiatives"
            text="Discover the most valued programs at KAR IES, designed to enrich learning, build leadership, and foster sporting excellence."
          />

          {/* Clean Segmented Tab Bar */}
          <div className="initiatives-tabs-container">
            <div className="initiatives-pill-tabs" role="tablist" aria-label="Filter initiatives">
              {TABS.map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={tab === t}
                  className={`init-tab-btn ${tab === t ? 'active' : ''}`}
                  onClick={() => setTab(t)}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Context Banner for High Visual Appeal */}
        <div className="initiatives-spotlight-bar">
          <div className="spotlight-badge">
            <Icon name="star" size={16} /> {highlight.tag}
          </div>
          <h4 className="spotlight-title">{highlight.headline}</h4>
          <span className="spotlight-stats">{highlight.stats}</span>
        </div>

        {/* Interactive Initiatives Grid */}
        <div className="initiatives-creative-grid" key={tab}>
          {list.map((it, i) => (
            <div key={it.text} className="init-card-creative" style={{ '--i': i }}>
              <div className="init-card-icon-wrap">
                <span className="init-icon-bubble">
                  <Icon name={it.icon} size={22} />
                </span>
                <span className="init-cat-pill">{it.cat}</span>
              </div>
              <div className="init-card-text">
                <p>{it.text}</p>
              </div>
              <div className="init-card-footer">
                <span className="init-bullet">
                  <Icon name="check" size={14} /> KAR IES Certified Program
                </span>
              </div>
            </div>
          ))}
        </div>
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

function EventHighlights() {
  const eventData = {
    title: 'BENGALURU RUN FOR EMPOWERMENT',
    subtitle: 'Run • Stay Healthy • Build a Stronger You',
    organizer: 'Organized by KAR IES',
    badge: 'Registrations Open',
    timing: '5:30 am – 10:30 am',
    date: 'Sunday, January 10, 2027',
    venue: 'Bengaluru, Karnataka',
    image: '/bengaluru-run-poster.jpg',
    distances: '5K & 10K Runs',
    description:
      "Join us for New Year's First Run! A run for empowerment designed to build endurance, promote wellness, and award 1st & 2nd cash prizes across all categories.",
  }

  return (
    <section className="section event-highlight-section" id="events">
      <div className="container">
        {/* Section Header */}
        <div className="section-title-clean">
          <span className="kicker-clean">FEATURED EVENTS</span>
          <h3>Upcoming Runs & Championships</h3>
          <p className="muted-clean">
            Accredited events designed for students, athletes, and fitness enthusiasts. Click <strong>View Details</strong> to see full race info and complete amenities.
          </p>
        </div>

        {/* Dual Grid: Featured Live Event + Empty Upcoming Event Placeholder */}
        <div className="events-catalog-grid dual-card-grid">
          {/* Main Bengaluru Run Event Card */}
          <div className="anvanta-event-card active-live-card">
            <div className="event-card-media poster-media-frame">
              <img
                src={eventData.image}
                alt={eventData.title}
                className="event-card-img poster-aspect"
              />
              <span className="event-status-pill open">{eventData.badge}</span>
              <span className="event-dist-tag">{eventData.distances}</span>
            </div>

            <div className="event-card-content">
              <div className="event-header-row">
                <h4 className="event-card-title">{eventData.title}</h4>
                <span className="event-card-org">{eventData.organizer}</span>
              </div>

              <div className="event-card-meta-line">
                <span className="meta-line-item">
                  <Icon name="calendar" size={15} />
                  <span><strong>Date:</strong> {eventData.date}</span>
                </span>
                <span className="meta-line-item">
                  <Icon name="clock" size={15} />
                  <span><strong>Timing:</strong> {eventData.timing}</span>
                </span>
                <span className="meta-line-item">
                  <Icon name="pin" size={15} />
                  <span><strong>Venue:</strong> {eventData.venue}</span>
                </span>
              </div>

              <div className="event-card-action">
                <Link
                  to="/events/bengaluru-run"
                  className="btn-view-details"
                  aria-label="View Details & Inclusions"
                >
                  <span className="arrow-circle">
                    <Icon name="arrow" size={15} />
                  </span>
                  View Details & Inclusions
                </Link>

                <Link to="/register" className="btn-quick-reg-pill">
                  Register Now <Icon name="arrow" size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Empty / Upcoming Event Card Placeholder */}
          <div className="anvanta-event-card empty-upcoming-card">
            <div className="event-card-media empty-media-frame">
              <div className="empty-card-visual">
                <span className="upcoming-pulse-icon">
                  <Icon name="calendar" size={36} />
                </span>
                <span className="upcoming-glow-ring" />
              </div>
              <span className="event-status-pill upcoming">Coming Soon</span>
              <span className="event-dist-tag">Upcoming 2027</span>
            </div>

            <div className="event-card-content empty-content-body">
              <div className="event-header-row">
                <h4 className="event-card-title">NEW EVENT ANNOUNCEMENT</h4>
                <span className="event-card-org">KAR IES Sports & Education Series</span>
              </div>

              <p className="empty-card-text">
                We are finalizing our next state & national level athletic tournament and academic conclave. Dates, venue route maps, and registrations will be revealed here soon!
              </p>

              <div className="event-card-meta-line empty-meta-strip">
                <span className="meta-line-item">
                  <Icon name="calendar" size={15} />
                  <span><strong>Date:</strong> To Be Announced</span>
                </span>
                <span className="meta-line-item">
                  <Icon name="pin" size={15} />
                  <span><strong>Locations:</strong> Hyderabad / Bengaluru</span>
                </span>
              </div>

              <div className="event-card-action">
                <Link to="/contact" className="btn-notify-upcoming">
                  <Icon name="megaphone" size={15} />
                  Get Notified First
                </Link>
              </div>
            </div>
          </div>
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

      {/* Featured Event Highlight matching Anvanta format & clean UI */}
      <EventHighlights />

      {/* KAR IES Core Pillars */}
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

      {/* Stats Counter */}
      <section className="stats">
        <div className="container stats-grid">
          {STATS.map((s) => <Stat key={s.label} {...s} />)}
        </div>
      </section>

      {/* Distinct Signature Initiatives */}
      <Initiatives />

      {/* Talent Pathway */}
      <Pathway />

      {/* Final Join CTA */}
      <JoinCTA />
    </>
  )
}
