import { useState } from 'react'
import { CONTACT, FORM_URL } from '../config'
import { FAQS } from '../data'
import { PageHero, SectionHead, Reveal, Accordion } from '../components/Common'
import Icon from '../components/Icon'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', phone: '', interest: 'Education', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // Open user's email client directly with pre-filled details to bd@karies.in
    const subject = encodeURIComponent(`Inquiry from ${form.name || 'Website Visitor'} - ${form.interest}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || 'N/A'}\nInterest: ${form.interest}\n\nMessage:\n${form.message}`
    )
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <>
      <PageHero crumb="Contact" title="Let’s talk" text="Tell us about your institution, company or team and how you would like to take part." />

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-info">
            <div className="info-row">
              <span className="icon-bubble"><Icon name="mail" size={22} /></span>
              <div>
                <small>Email</small>
                <p>
                  <a href={`mailto:${CONTACT.email}`} className="contact-link">
                    {CONTACT.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="info-row">
              <span className="icon-bubble"><Icon name="phone" size={22} /></span>
              <div>
                <small>Call Us</small>
                <div className="phone-links-stack">
                  {CONTACT.phones.map((p) => (
                    <a key={p} href={`tel:${p}`} className="contact-link phone-chip">
                      +91 {p}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <a className="btn btn-primary" href={FORM_URL}>Open the customer information form</a>
          </Reveal>

          <Reveal delay={120} className="form-card">
            {sent ? (
              <div className="sent">
                <span className="icon-bubble lg"><Icon name="check" size={30} /></span>
                <h3>Message ready, {form.name || 'friend'}!</h3>
                <p>Opening your email client to send your message to {CONTACT.email}. You can also call us directly on any of our contact numbers.</p>
                <button className="btn btn-primary" onClick={() => setSent(false)}>Send another</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <label>Full name<input required value={form.name} onChange={set('name')} placeholder="Your name" /></label>
                <div className="row">
                  <label>Email<input required type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" /></label>
                  <label>Phone<input value={form.phone} onChange={set('phone')} placeholder="Optional" /></label>
                </div>
                <label>I am interested in
                  <select value={form.interest} onChange={set('interest')}>
                    <option>Education</option><option>Sports & Games</option><option>Conferences</option>
                    <option>Corporate tournaments / CSR</option><option>Something else</option>
                  </select>
                </label>
                <label>Message<textarea required rows="5" value={form.message} onChange={set('message')} placeholder="How can we help?" /></label>
                <button className="btn btn-primary" type="submit"><Icon name="send" size={18} /> Send message</button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      <section className="section tinted">
        <div className="container narrow">
          <SectionHead center title="Frequently asked questions" />
          <Accordion items={FAQS} />
        </div>
      </section>
    </>
  )
}
