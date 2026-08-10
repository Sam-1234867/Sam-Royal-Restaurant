import { useMemo, useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import FeaturedDishes from './components/FeaturedDishes'
import Chefs from './components/Chefs'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Reservation from './components/Reservation'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const [orderItems, setOrderItems] = useState([])

  const addToOrder = (item) => {
    setOrderItems((current) => {
      const existing = current.find((entry) => entry.id === item.id)
      if (existing) {
        return current.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry,
        )
      }
      return [...current, { ...item, quantity: 1 }]
    })
  }

  const updateQuantity = (id, delta) => {
    setOrderItems((current) =>
      current
        .map((item) => (item.id === id ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const removeItem = (id) => {
    setOrderItems((current) => current.filter((item) => item.id !== id))
  }

  const orderCount = useMemo(() => orderItems.reduce((sum, item) => sum + item.quantity, 0), [orderItems])

  return (
    <div className="app-shell">
      <Navbar orderCount={orderCount} />
      <main>
        <Hero />
        <About />
        <Menu
          orderItems={orderItems}
          onAddToOrder={addToOrder}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeItem}
        />
        <FeaturedDishes onAddToOrder={addToOrder} />
        <Chefs />
        <Gallery />
        <Testimonials />
        <Reservation />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
