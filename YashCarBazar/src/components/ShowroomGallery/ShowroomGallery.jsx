import { useState } from 'react'
import './ShowroomGallery.css'

const ShowroomGallery = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const galleryImages = [
    {
      id: 1,
      src: '/showroom/1.jpg',
      alt: 'Showroom Front View',
      caption: 'Available at Yash Car Bazaar'
    },
    {
      id: 2,
      src: '/showroom/2.jpg',
      alt: 'Premium Sedan Collection',
      caption: 'Available at Yash Car Bazaar'
    },
    {
      id: 3,
      src: '/showroom/3.jpg',
      alt: 'Compact SUVs',
      caption: 'Available at Yash Car Bazaar'
    },
    {
      id: 4,
      src: '/showroom/4.jpg',
      alt: 'Hatchback Section',
      caption: 'Available at Yash Car Bazaar'
    },
    {
      id: 5,
      src: '/showroom/5.jpg',
      alt: 'Customer Delivery Area',
      caption: 'Available at Yash Car Bazaar'
    },
    {
      id: 6,
      src: '/showroom/6.jpg',
      alt: 'Yash Car Bazaar Stock',
      caption: 'Available at Yash Car Bazaar'
    }
  ]

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <section className="showroom-gallery section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">Showroom & Car Gallery</h2>
          <p className="section-subtitle">
            Real Cars. Real Showroom. Real Trust. Visit us today to experience quality.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="gallery-wrapper">
          {/* Main Carousel */}
          <div className="gallery-carousel">
            <div className="carousel-main">
              <img 
                src={galleryImages[activeIndex].src} 
                alt={galleryImages[activeIndex].alt}
                className="carousel-image"
              />
              <div className="carousel-overlay">
                <span className="carousel-caption">{galleryImages[activeIndex].caption}</span>
              </div>
              
              {/* Navigation Arrows */}
              <button className="carousel-btn carousel-btn-prev" onClick={prevSlide} aria-label="Previous">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m15 18-6-6 6-6"/>
                </svg>
              </button>
              <button className="carousel-btn carousel-btn-next" onClick={nextSlide} aria-label="Next">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18 6-6-6-6"/>
                </svg>
              </button>
            </div>

            {/* Thumbnails */}
            <div className="carousel-thumbnails">
              {galleryImages.map((image, index) => (
                <button
                  key={image.id}
                  className={`thumbnail ${index === activeIndex ? 'active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <img src={image.src} alt={image.alt} />
                </button>
              ))}
            </div>
          </div>

          {/* Gallery Grid (Desktop) */}
          <div className="gallery-grid">
            {galleryImages.map((image, index) => (
              <div 
                key={image.id} 
                className={`gallery-item ${index === 0 ? 'large' : ''}`}
                onClick={() => setActiveIndex(index)}
              >
                <img src={image.src} alt={image.alt} />
                <div className="gallery-item-overlay">
                  <span className="gallery-item-caption">{image.caption}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Premium Collection Badge */}
        <div className="premium-badge">
          <div className="premium-badge-content">
            <div className="premium-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                <path d="m2 17 10 5 10-5"/>
                <path d="m2 12 10 5 10-5"/>
              </svg>
            </div>
            <div className="premium-text">
              <span className="premium-title">PREMIUM COLLECTION</span>
              <span className="premium-subtitle">Handpicked quality vehicles</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ShowroomGallery
