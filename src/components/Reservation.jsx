import { useState } from 'react'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  guests: '',
  date: '',
  time: '',
  request: '',
}

function Reservation() {
  const [formData, setFormData] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const nextErrors = {}

    if (!formData.name.trim()) nextErrors.name = 'Name is required.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) nextErrors.email = 'Enter a valid email.'
    if (!formData.phone.trim()) nextErrors.phone = 'Phone number is required.'
    if (!formData.guests) nextErrors.guests = 'Number of guests is required.'
    if (!formData.date) nextErrors.date = 'Date is required.'
    if (!formData.time) nextErrors.time = 'Time is required.'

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
    setFormData(initialForm)
  }

  return (
    <section id="reservation" className="section reservation-section">
      <div className="section-heading">
        <p className="eyebrow">Reserve Your Table</p>
        <h2>Join us for an elegant evening of fine dining.</h2>
      </div>

      <div className="reservation-card">
        <form className="reservation-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label>
              <span>Full Name</span>
              <input name="name" type="text" value={formData.name} onChange={handleChange} />
              {errors.name && <small>{errors.name}</small>}
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" value={formData.email} onChange={handleChange} />
              {errors.email && <small>{errors.email}</small>}
            </label>
            <label>
              <span>Phone Number</span>
              <input name="phone" type="tel" value={formData.phone} onChange={handleChange} />
              {errors.phone && <small>{errors.phone}</small>}
            </label>
            <label>
              <span>Number of Guests</span>
              <input name="guests" type="number" min="1" value={formData.guests} onChange={handleChange} />
              {errors.guests && <small>{errors.guests}</small>}
            </label>
            <label>
              <span>Date</span>
              <input name="date" type="date" value={formData.date} onChange={handleChange} />
              {errors.date && <small>{errors.date}</small>}
            </label>
            <label>
              <span>Time</span>
              <input name="time" type="time" value={formData.time} onChange={handleChange} />
              {errors.time && <small>{errors.time}</small>}
            </label>
          </div>

          <label>
            <span>Special Request</span>
            <textarea name="request" rows="4" value={formData.request} onChange={handleChange} />
          </label>

          <button type="submit" className="button button-primary">
            Reserve Now
          </button>

          {submitted && <p className="success-message">Thank you! Your table reservation request has been received.</p>}
        </form>
      </div>
    </section>
  )
}

export default Reservation
