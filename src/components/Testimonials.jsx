import { testimonialData } from '../data/testimonialData'

function Testimonials() {
  return (
    <section id="reviews" className="section testimonials-section">
      <div className="section-heading">
        <p className="eyebrow">What Our Guests Say</p>
        <h2>Trusted by diners who appreciate excellence.</h2>
      </div>

      <div className="testimonials-grid">
        {testimonialData.map((item) => (
          <article className="testimonial-card" key={item.id}>
            <div className="stars" aria-label={`${item.rating} star review`}>
              {'★'.repeat(item.rating)}
            </div>
            <p className="quote">“{item.quote}”</p>
            <strong>— {item.name}</strong>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
