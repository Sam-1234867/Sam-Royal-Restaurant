function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <p className="eyebrow">Welcome to Sam Royal Restaurant</p>
        <h1>Where Royal Taste Meets Exceptional Dining</h1>
        <p className="hero-text">
          Experience delicious cuisine, elegant surroundings, and unforgettable moments in a warm, luxurious setting.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#reservation">
            Reserve a Table
          </a>
          <a className="button button-secondary" href="#menu">
            Explore Our Menu
          </a>
        </div>
      </div>

      <div className="scroll-indicator" aria-hidden="true">
        <span className="scroll-line" />
      </div>
    </section>
  )
}

export default Hero
