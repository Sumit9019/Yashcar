import { useState, useEffect } from 'react'
import './Hero.css'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  
  const heroImages = [
    '/hero-car.jpg',
    '/hero-car-2.jpg',
    '/hero-car-3.jpg'
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const goToPrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
  }

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
  }

  return (
    <section className="hero">
      {/* Background Image Slideshow */}
      <div className="hero-slideshow">
        {heroImages.map((image, index) => (
          <div 
            key={index}
            className={`hero-slide ${index === currentSlide ? 'active' : ''}`}
          >
            <img src={image} alt={`Hero slide ${index + 1}`} />
          </div>
        ))}
        <div className="hero-overlay"></div>
      </div>

      {/* Navigation Arrows */}
      <button className="hero-nav-btn hero-nav-prev" onClick={goToPrevSlide} aria-label="Previous slide">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m15 18-6-6 6-6"/>
        </svg>
      </button>
      <button className="hero-nav-btn hero-nav-next" onClick={goToNextSlide} aria-label="Next slide">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m9 18 6-6-6-6"/>
        </svg>
      </button>

      {/* Hero Content - Centered */}
      <div className="container hero-container">
        <div className="hero-content">
          {/* Main Heading */}
          <h1 className="hero-title">
            <span className="hero-title-line">Best Used Cars in</span>
            <span className="hero-title-highlight">Gorakhpur</span>
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle">
            Trusted Local Used Car Dealer – Yash Car Bazaar
          </p>

          {/* Tagline */}
          <p className="hero-tagline">
            Premium Quality at Best Prices
          </p>

          {/* CTA Buttons */}
          <div className="hero-buttons">
            <a href="/cars" className="btn btn-primary hero-btn">
              View Used Cars
            </a>
            <a 
              href="https://wa.me/919935369111" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-secondary hero-btn"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="slide-indicators">
          {heroImages.map((_, index) => (
            <button 
              key={index}
              className={`slide-dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Hero
