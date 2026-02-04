import { useState } from 'react'
import './Testimonials.css'

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      initial: 'R',
      rating: 5,
      review: "Excellent service and genuine cars! Bought a Swift from Yash Car Bazaar. Very happy with the transparent dealing and fair price."
    },
    {
      id: 2,
      name: 'Priya Singh',
      initial: 'P',
      rating: 5,
      review: "Best used car dealer in Gorakhpur. They helped me with car loan and insurance. Professional and trustworthy team."
    },
    {
      id: 3,
      name: 'Amit Verma',
      initial: 'A',
      rating: 5,
      review: "Great experience! Got a well-maintained Hyundai i20 at a great price. Highly recommend Yash Car Bazaar to everyone."
    },
    {
      id: 4,
      name: 'Sunita Devi',
      initial: 'S',
      rating: 5,
      review: "Very satisfied with my purchase. The team was helpful throughout the process. Documentation was smooth and hassle-free."
    },
    {
      id: 5,
      name: 'Mohit Gupta',
      initial: 'M',
      rating: 5,
      review: "Bought my first car from here. Vinay ji personally helped me select the right car within my budget. Thank you!"
    }
  ]

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const renderStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <svg 
        key={index}
        xmlns="http://www.w3.org/2000/svg" 
        width="18" 
        height="18" 
        viewBox="0 0 24 24" 
        fill={index < rating ? "currentColor" : "none"}
        stroke="currentColor" 
        strokeWidth="2"
        className={index < rating ? 'star-filled' : 'star-empty'}
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ))
  }

  return (
    <section className="testimonials section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">
            Real reviews from real customers
          </p>
        </div>

        {/* Testimonials Carousel */}
        <div className="testimonials-carousel">
          {/* Navigation Arrows */}
          <button 
            className="carousel-nav nav-prev" 
            onClick={prevTestimonial}
            aria-label="Previous testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6"/>
            </svg>
          </button>

          {/* Cards Container */}
          <div className="testimonials-container">
            <div 
              className="testimonials-track"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="testimonial-card">
                  {/* Avatar */}
                  <div className="testimonial-avatar">
                    <span>{testimonial.initial}</span>
                  </div>

                  {/* Name */}
                  <h4 className="testimonial-name">{testimonial.name}</h4>

                  {/* Rating */}
                  <div className="testimonial-rating">
                    {renderStars(testimonial.rating)}
                  </div>

                  {/* Review */}
                  <p className="testimonial-review">"{testimonial.review}"</p>
                </div>
              ))}
            </div>
          </div>

          <button 
            className="carousel-nav nav-next" 
            onClick={nextTestimonial}
            aria-label="Next testimonial"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6"/>
            </svg>
          </button>
        </div>

        {/* Desktop Grid View */}
        <div className="testimonials-grid">
          {testimonials.slice(0, 3).map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              {/* Avatar */}
              <div className="testimonial-avatar">
                <span>{testimonial.initial}</span>
              </div>

              {/* Name */}
              <h4 className="testimonial-name">{testimonial.name}</h4>

              {/* Rating */}
              <div className="testimonial-rating">
                {renderStars(testimonial.rating)}
              </div>

              {/* Review */}
              <p className="testimonial-review">"{testimonial.review}"</p>
            </div>
          ))}
        </div>

        {/* Dots Indicator */}
        <div className="testimonials-dots">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
