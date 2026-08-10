import { useState } from 'react'

const initialContact = {
  name: '',
  email: '',
  message: '',
}

function Contact() {
  const [formData, setFormData] = useState(initialContact)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Enter a valid email.'
    if (!formData.message.trim()) nextErrors.message = 'Message is required.'
    return nextErrors
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false)
      return
    }

    setSubmitted(true)
    setFormData(initialContact)
  }

  return (
    <section id="contact" className="section contact-section">
      <div className="section-heading">
        <p className="eyebrow">Contact Us</p>
        <h2>Visit us or reach out for reservations and inquiries.</h2>
      </div>

      <div className="contact-grid">
        <div className="contact-card">
          <h3>Visit Us</h3>
          <p><strong>Address:</strong> 123 Royal Avenue, City Center</p>
          <p><strong>Phone:</strong> +92 300 1234567</p>
          <p><strong>Email:</strong> <a href="mailto:info@samroyalrestaurant.com">info@samroyalrestaurant.com</a></p>
          <div className="hours">
            <h4>Opening Hours</h4>
            <p>Monday – Thursday<br />11:00 AM – 10:00 PM</p>
            <p>Friday – Sunday<br />11:00 AM – 11:30 PM</p>
          </div>
        </div>

        <div className="contact-card">
          <h3>Find Us</h3>
          <div className="map-placeholder">Map Placeholder</div>
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <label>
              <span>Name</span>
              <input name="name" type="text" value={formData.name} onChange={handleChange} />
              {errors.name && <small>{errors.name}</small>}
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" value={formData.email} onChange={handleChange} />
              {errors.email && <small>{errors.email}</small>}
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="4" value={formData.message} onChange={handleChange} />
              {errors.message && <small>{errors.message}</small>}
            </label>
            <button type="submit" className="button button-primary">Send Message</button>
            {submitted && <p className="success-message">Thanks for reaching out. We will get back to you soon.</p>}
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
