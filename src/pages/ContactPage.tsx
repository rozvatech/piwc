import { useState } from 'react'
import Navbar from '../components/Navbar'
import './ContactPage.css'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // handle submission
  }

  return (
    <div className="contact-page">
      <Navbar />

      <div className="contact-hero">
        <p className="contact-eyebrow">We'd love to hear from you</p>
        <h1 className="contact-title">Contact Us</h1>
        <p className="contact-vision">
          The vision of Pentecost International Worship Center (PIWC) at Atomic (PIWC – Atomic)
          is to become an excellent Christian Centre where people find the true meaning of life in
          Christ and where we teach them how to live for Him.
        </p>
      </div>

      <div className="contact-body">

        {/* Left — Info */}
        <div className="contact-info">
          <h3>Reach us through</h3>
          <div className="contact-details">
            <div className="contact-detail-item">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              <p>Atomic down, Near ECG office</p>
            </div>
            <div className="contact-detail-item">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.6 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.82a16 16 0 0 0 6.29 6.29l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <div>
                <p>Telephone: +233 (0) 30 293 5891</p>
                <p>Mobile: +233 (0) 50 612 3937</p>
              </div>
            </div>
            <div className="contact-detail-item">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
              <p>P.O. Box WY 456, Kwabenya, Accra</p>
            </div>
          </div>

          <h3>Social Networks</h3>
          <div className="contact-socials">
            <a href="https://facebook.com/piwcatomicaccra" target="_blank" rel="noreferrer" className="social-link">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              @piwcatomicaccra
            </a>
            <a href="https://instagram.com/piwc_atomic" target="_blank" rel="noreferrer" className="social-link">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              @piwc_atomic
            </a>
            <a href="https://twitter.com/piwcatomic" target="_blank" rel="noreferrer" className="social-link">
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              @piwcatomic
            </a>
          </div>
        </div>

        {/* Right — Form */}
        <div className="contact-form-wrap">
          <h3>Send us a Message</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone No."
              value={form.phone}
              onChange={handleChange}
            />
            <textarea
              name="message"
              placeholder="Message"
              rows={6}
              value={form.message}
              onChange={handleChange}
              required
            />
            <button type="submit" className="contact-submit">Send Message</button>
          </form>
        </div>

      </div>

      {/* Map */}
      <div className="contact-map">
        <iframe
          title="PIWC Atomic Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.3!2d-0.1769!3d5.6502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNcKwMzknMDAuNyJOIDDCsDEwJzM2LjgiVw!5e0!3m2!1sen!2sgh!4v1"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  )
}
