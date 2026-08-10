import { useEffect, useState } from 'react'

const stats = [
  { value: 10, suffix: '+', label: 'Years of Experience' },
  { value: 50, suffix: '+', label: 'Signature Dishes' },
  { value: 20, suffix: '+', label: 'Professional Staff' },
  { value: 10000, suffix: '+', label: 'Happy Guests' },
]

function About() {
  const [visible, setVisible] = useState(false)
  const [displayedValues, setDisplayedValues] = useState(stats.map(() => 0))

  useEffect(() => {
    const section = document.getElementById('about')
    if (!section) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return undefined

    const timers = stats.map((stat, index) =>
      window.setTimeout(() => {
        setDisplayedValues((prev) => {
          const next = [...prev]
          next[index] = stat.value
          return next
        })
      }, index * 180),
    )

    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [visible])

  return (
    <section id="about" className="section about-section">
      <div className="section-heading">
        <p className="eyebrow">Our Story</p>
        <h2>Crafting unforgettable dining moments with grace and flavor.</h2>
      </div>

      <div className="about-grid">
        <div className="about-image-card">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80"
            alt="Elegant interior of Sam Royal Restaurant"
            loading="lazy"
          />
        </div>

        <div className="about-content">
          <p>
            Sam Royal Restaurant was created with a passion for exceptional food, warm hospitality, and unforgettable dining experiences.
          </p>
          <p>
            We combine traditional flavors with modern culinary techniques to create dishes that are both delicious and beautifully presented.
          </p>

          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div className="stat-card" key={stat.label}>
                <strong>{displayedValues[index]}{stat.suffix}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>

          <a className="button button-primary" href="#menu">
            Discover More
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
