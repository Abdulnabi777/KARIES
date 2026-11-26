import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../components/Icon'

export default function EventDetails() {
  const [selectedCategory, setSelectedCategory] = useState('10k')

  const raceInfo = {
    title: 'Bengaluru Run for Empowerment',
    subtitle: 'Your Next Personal Record Starts Here',
    tagline: 'Run • Stay Healthy • Build a Stronger You',
    date: '10 January 2027',
    dayTime: 'Sunday · 5:30 am – 10:30 am',
    location: 'Karnataka',
    venue: 'Bengaluru, Karnataka',
    phones: ['9513256999', '9482753007', '7026012333'],
    email: 'bd@karies.in',
    organizer: 'KAR IES',
    bannerImg: '/bengaluru-run-banner.jpg',
    posterImg: '/bengaluru-run-poster.jpg',
  }

  const categories = [
    {
      id: '10k',
      name: '10K Run (Timed Run)',
      distance: '10 KM',
      badge: 'Competitive & Endurance',
      price: '₹1,116',
      flagOff: '6:00 AM',
      cutOff: '2 Hours',
      criteria: 'Open to all age groups',
      prizes: '1st & 2nd Cash Prizes & Podiums across all age brackets',
      color: '#ff7a00',
    },
    {
      id: '5k',
      name: '5K Run (Timed Run)',
      distance: '5 KM',
      badge: 'Fitness & Beginners',
      price: '₹900',
      flagOff: '6:30 AM',
      cutOff: '1 Hour 15 Mins',
      criteria: 'Youth, students, families & fitness lovers',
      prizes: '1st & 2nd Cash Prizes & Podiums',
      color: '#2563eb',
    },
  ]

  const inclusions = [
    { icon: 'medal', title: 'Finisher Medal', desc: 'Commemorative embossed metal medal awarded at the finish line.' },
    { icon: 'star', title: 'Official Event T-Shirt', desc: 'High-performance micro-poly athletic dry-fit running tee.' },
    { icon: 'flag', title: 'RFID Timing BIB', desc: 'Official chipped race bib with verified split and finish tracking.' },
    { icon: 'news', title: 'E-Certificate', desc: 'Instant downloadable certified timing result certificate.' },
    { icon: 'activity', title: 'Nutritious Hot Breakfast', desc: 'Hygienic wholesome post-race recovery breakfast for all runners.' },
    { icon: 'sprout', title: 'Hydration & Nutrition Stations', desc: 'Fresh water, oranges, lemons, energy drinks and jaggery on course.' },
    { icon: 'heart', title: 'Medical & Rehab Assistance', desc: 'Ambulance, certified paramedics, first aid and physiotherapy support.' },
    { icon: 'trophy', title: 'Attractive Cash Prizes', desc: 'Handsome cash awards and trophies for 1st & 2nd toppers across categories.' },
  ]

  const activeCat = categories.find((c) => c.id === selectedCategory) || categories[0]

  return (
    <div className="event-detail-page">
      {/* Top Breadcrumb */}
      <div className="event-detail-top-nav">
        <div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/#events">Events</Link>
            <span>/</span>
            <span aria-current="page">Bengaluru Run for Empowerment</span>
          </nav>
        </div>
      </div>

      <div className="container event-detail-container">
        {/* Top Banner Image matching uploaded reference */}
        <div className="event-main-hero-banner">
          <img
            src={raceInfo.bannerImg}
            alt={raceInfo.title}
            className="event-banner-visual"
            onError={(e) => {
              e.currentTarget.src = raceInfo.posterImg
            }}
          />
        </div>

        {/* Location & Time Subheader matching Anvanta screenshot */}
        <div className="event-quick-strip">
          <div className="quick-strip-left">
            <span className="strip-item">
              <Icon name="pin" size={17} /> Bengaluru, Karnataka
            </span>
            <span className="strip-item">
              <Icon name="clock" size={17} /> 5:30 am – 10:30 am
            </span>
          </div>
          <div className="quick-strip-right">
            <span className="badge-open">Registrations Open</span>
          </div>
        </div>

        {/* Main Content & Sidebar Grid */}
        <div className="event-content-grid">
          {/* Left Column: About, Categories & What's Included */}
          <div className="event-primary-col">
            <div className="event-heading-block">
              <h1 className="event-page-title">{raceInfo.subtitle}</h1>
              <p className="event-page-kicker">{raceInfo.title} · {raceInfo.tagline}</p>
            </div>

            {/* About The Race section */}
            <section className="event-info-section">
              <h2 className="event-subhead">About The Race</h2>
              <div className="event-editorial-text">
                <p>
                  The <strong>Bengaluru Run for Empowerment</strong> is organized by <strong>KAR IES</strong> to strengthen and build endurance levels of the sports fraternity irrespective of age limit.
                </p>
                <p>
                  Handsome cash prizes and awards will be presented to the winners and toppers of the run. The judges will have the final authority to consolidate the winners and announce the podium standings.
                </p>
                <p>
                  All basic amenities along with a hot, nutritious breakfast will be arranged for all participants. Uninterrupted water facility along with jaggery powder, fresh oranges, and lemons will be served during the run.
                </p>
                <p>
                  A properly established hospital and paramedic team will provide medical aid throughout the run, and dedicated rehabilitation and physiotherapy facilities will also be provided.
                </p>
              </div>
            </section>

            {/* Categories Selector */}
            <section className="event-info-section">
              <h2 className="event-subhead">Race Categories</h2>
              <p className="section-note">Select a category to view specific timings, criteria, and register.</p>

              <div className="category-selection-grid">
                {categories.map((cat) => (
                  <div
                    key={cat.id}
                    className={`cat-select-card ${selectedCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                    style={{ '--cat-color': cat.color }}
                  >
                    <div className="cat-card-header-bar">
                      <span className="cat-pill">{cat.badge}</span>
                      <span className="cat-price-tag">{cat.price}</span>
                    </div>
                    <h3 className="cat-name">{cat.name}</h3>
                    <div className="cat-mini-specs">
                      <span><Icon name="clock" size={14} /> Flag-off: {cat.flagOff}</span>
                      <span><Icon name="activity" size={14} /> Distance: {cat.distance}</span>
                    </div>
                    <div className="cat-radio-indicator">
                      <span className="radio-dot" />
                      <span>{selectedCategory === cat.id ? 'Selected' : 'Click to View'}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected Category Highlights & Direct Register CTA */}
              <div className="selected-cat-action-banner" style={{ '--cat-color': activeCat.color }}>
                <div className="cat-action-left">
                  <span className="cat-action-badge">{activeCat.badge}</span>
                  <h4>{activeCat.name} — {activeCat.price}</h4>
                  <ul className="cat-action-points">
                    <li><Icon name="clock" size={15} /> Flag-off at <strong>{activeCat.flagOff}</strong> (Cut-off: {activeCat.cutOff})</li>
                    <li><Icon name="users" size={15} /> Eligibility: <strong>{activeCat.criteria}</strong></li>
                    <li><Icon name="trophy" size={15} /> Prizes: <strong>{activeCat.prizes}</strong></li>
                  </ul>
                </div>
                <div className="cat-action-right">
                  <Link to="/register" className="btn btn-register-selected">
                    Register for {activeCat.distance} <Icon name="arrow" size={16} />
                  </Link>
                </div>
              </div>
            </section>

            {/* What's Included Section */}
            <section className="event-info-section">
              <h2 className="event-subhead">What&apos;s Included</h2>
              <p className="section-note">What you get with each category registration.</p>

              <div className="what-included-grid">
                {inclusions.map((item, index) => (
                  <div key={index} className="included-item-card">
                    <span className="included-icon-box">
                      <Icon name={item.icon} size={22} />
                    </span>
                    <div className="included-meta">
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Group & Corporate Registration Banner */}
            <div className="event-corporate-banner">
              <span className="corp-icon"><Icon name="users" size={24} /></span>
              <div>
                <h4>Running Clubs, Colleges & Corporates</h4>
                <p>Special group registration discounts and CSR participation avenues are available for groups of 10+ participants.</p>
              </div>
              <Link to="/contact" className="btn btn-outline-corp">
                Inquire for Group <Icon name="arrow" size={15} />
              </Link>
            </div>
          </div>

          {/* Right Column: Sticky Race Info Card matching Anvanta Reference */}
          <aside className="event-sidebar-col">
            <div className="race-info-card">
              <div className="race-info-header">
                <h3>Race Info</h3>
                <span className="accent-bar" />
              </div>

              <div className="race-info-rows">
                <div className="info-item">
                  <span className="info-label">Date:</span>
                  <span className="info-val">{raceInfo.date}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Time:</span>
                  <span className="info-val">5:30 am – 10:30 am</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Contact:</span>
                  <div className="info-phones-stack">
                    {raceInfo.phones.map((phone) => (
                      <a key={phone} href={`tel:${phone}`} className="info-val phone-link">
                        +91 {phone}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="info-item">
                  <span className="info-label">Email:</span>
                  <a href={`mailto:${raceInfo.email}`} className="info-val email-link">
                    {raceInfo.email}
                  </a>
                </div>
                <div className="info-item">
                  <span className="info-label">Location:</span>
                  <span className="info-val">{raceInfo.location}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Venue:</span>
                  <span className="info-val">{raceInfo.venue}</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Organizer:</span>
                  <span className="info-val">{raceInfo.organizer}</span>
                </div>
              </div>

              <div className="race-info-poster-preview">
                <img
                  src={raceInfo.posterImg}
                  alt="Race Official Poster"
                  className="sidebar-poster-img"
                />
              </div>

              <div className="race-info-actions">
                <Link to="/register" className="btn btn-sidebar-register">
                  Proceed to Register <Icon name="arrow" size={16} />
                </Link>
                <Link to="/contact" className="btn btn-sidebar-contact">
                  Have Questions? Contact Us
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
