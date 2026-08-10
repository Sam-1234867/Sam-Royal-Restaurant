import { menuData } from '../data/menuData'

function FeaturedDishes({ onAddToOrder }) {
  const featuredItems = menuData.filter((item) => item.featured)

  return (
    <section className="section featured-section">
      <div className="section-heading">
        <p className="eyebrow">Chef&apos;s Special</p>
        <h2>Signature dishes curated by our royal kitchen team.</h2>
      </div>

      <div className="featured-grid">
        {featuredItems.map((item) => (
          <article className="featured-card" key={item.id}>
            <img src={item.image} alt={item.name} loading="lazy" />
            <div className="featured-card-body">
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <div className="featured-meta">
                <span className="price">Rs. {item.price.toLocaleString('en-PK')}</span>
                <span>{'★'.repeat(item.rating)}</span>
              </div>
              <button type="button" className="button button-primary" onClick={() => onAddToOrder(item)}>
                Order Now
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default FeaturedDishes
