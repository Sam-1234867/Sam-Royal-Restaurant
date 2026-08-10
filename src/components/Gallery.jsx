import { useEffect, useState } from 'react'
import { galleryData } from '../data/galleryData'

function Gallery() {
  const [activeImage, setActiveImage] = useState(null)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (!activeImage) return
      if (event.key === 'Escape') {
        setActiveImage(null)
      }
      if (event.key === 'ArrowRight') {
        setActiveImage((current) => (current === galleryData.length - 1 ? 0 : current + 1))
      }
      if (event.key === 'ArrowLeft') {
        setActiveImage((current) => (current === 0 ? galleryData.length - 1 : current - 1))
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeImage])

  return (
    <section id="gallery" className="section gallery-section">
      <div className="section-heading">
        <p className="eyebrow">Our Gallery</p>
        <h2>Moments of elegance, flavor, and hospitality.</h2>
      </div>

      <div className="gallery-grid">
        {galleryData.map((image, index) => (
          <button
            key={image.id}
            type="button"
            className="gallery-item"
            onClick={() => setActiveImage(index)}
            aria-label={`Open ${image.alt}`}
          >
            <img src={image.src} alt={image.alt} loading="lazy" />
          </button>
        ))}
      </div>

      {activeImage !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setActiveImage(null)}>
          <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="lightbox-close" onClick={() => setActiveImage(null)} aria-label="Close gallery image">
              ×
            </button>
            <img src={galleryData[activeImage].src} alt={galleryData[activeImage].alt} />
            <div className="lightbox-nav">
              <button type="button" onClick={() => setActiveImage((current) => (current === 0 ? galleryData.length - 1 : current - 1))}>
                Previous
              </button>
              <button type="button" onClick={() => setActiveImage((current) => (current === galleryData.length - 1 ? 0 : current + 1))}>
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default Gallery
