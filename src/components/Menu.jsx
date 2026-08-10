import { useMemo, useState } from 'react'
import { menuData } from '../data/menuData'

const categories = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Desserts', 'Drinks']

function Menu({ orderItems, onAddToOrder, onUpdateQuantity, onRemoveItem }) {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') {
      return menuData
    }
    return menuData.filter((item) => item.category === selectedCategory)
  }, [selectedCategory])

  const total = useMemo(
    () => orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [orderItems],
  )

  return (
    <section id="menu" className="section menu-section">
      <div className="section-heading">
        <p className="eyebrow">Our Royal Menu</p>
        <h2>Delicious flavors crafted with passion and precision.</h2>
      </div>

      <div className="filter-row" role="tablist" aria-label="Menu filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-button ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
            aria-pressed={selectedCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="menu-layout">
        <div className="menu-grid">
          {visibleItems.map((item) => (
            <article className="menu-card" key={item.id}>
              <img src={item.image} alt={item.name} loading="lazy" />
              <div className="menu-card-body">
                <div className="menu-card-top">
                  <h3>{item.name}</h3>
                  <span className="price">Rs. {item.price.toLocaleString('en-PK')}</span>
                </div>
                <p>{item.description}</p>
                <div className="menu-meta">
                  <span>{'★'.repeat(item.rating)}</span>
                  <button type="button" className="order-button" onClick={() => onAddToOrder(item)}>
                    Add to Order
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="order-panel" aria-label="Order summary">
          <div className="order-panel-header">
            <h3>Order Summary</h3>
            <p>Fresh from our kitchen</p>
          </div>

          {orderItems.length === 0 ? (
            <p className="empty-order">Your order is empty. Add a dish to begin.</p>
          ) : (
            <ul className="order-list">
              {orderItems.map((item) => (
                <li key={item.id} className="order-item">
                  <div>
                    <strong>{item.name}</strong>
                    <p>Rs. {item.price.toLocaleString('en-PK')} each</p>
                  </div>
                  <div className="quantity-controls">
                    <button type="button" onClick={() => onUpdateQuantity(item.id, -1)} aria-label={`Decrease ${item.name}`}>
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => onUpdateQuantity(item.id, 1)} aria-label={`Increase ${item.name}`}>
                      +
                    </button>
                  </div>
                  <button type="button" className="remove-button" onClick={() => onRemoveItem(item.id)}>
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}

          <div className="order-total">
            <span>Total</span>
            <strong>Rs. {total.toLocaleString('en-PK')}</strong>
          </div>
        </aside>
      </div>
    </section>
  )
}

export default Menu
