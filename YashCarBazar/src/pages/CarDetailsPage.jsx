import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import './CarDetailsPage.css'

const CarDetailsPage = () => {
  const { id } = useParams()
  const [activeImage, setActiveImage] = useState(0)
  const [showEnquiry, setShowEnquiry] = useState(false)
  const [car, setCar] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [similarCars, setSimilarCars] = useState([])

  useEffect(() => {
    const fetchCarDetails = async () => {
      try {
        setLoading(true)
        // Fetch specific car
        const response = await fetch(`http://localhost:5000/api/cars/${id}`)
        const result = await response.json()

        if (result.success) {
          setCar(result.data)
        } else {
          setError('Car not found')
        }

        // Fetch all cars for "Similar Cars" section (simple implementation)
        const allResponse = await fetch('http://localhost:5000/api/cars')
        const allResult = await allResponse.json()
        if (allResult.success && Array.isArray(allResult.data.cars)) {
          // Filter out current car and take up to 3 others
          const others = allResult.data.cars.filter(c => c.id !== id).slice(0, 3)
          setSimilarCars(others)
        }

      } catch (err) {
        console.error('Error fetching car details:', err)
        setError('Error connecting to server')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchCarDetails()
    }
  }, [id])

  if (loading) return <div className="loading-state" style={{ padding: '5rem', textAlign: 'center' }}>Loading car details...</div>
  if (error || !car) return <div className="error-state" style={{ padding: '5rem', textAlign: 'center', color: 'red' }}>{error || 'Car not found'}</div>

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN').format(price)
  }

  const formatKm = (km) => {
    return new Intl.NumberFormat('en-IN').format(km)
  }

  const handleEnquiry = (e) => {
    e.preventDefault()
    // Handle form submission - integrate with Firebase later
    alert('Thank you for your enquiry! We will contact you soon.')
    setShowEnquiry(false)
  }

  const shareOnWhatsApp = () => {
    const text = `Hi, I'm interested in this car:\n${car.brand} ${car.model} (${car.year})\nPrice: ₹${formatPrice(car.price)}\nPlease share more details.`
    window.open(`https://wa.me/919935369111?text=${encodeURIComponent(text)}`, '_blank')
  }

  return (
    <div className="car-details-page">
      {/* Breadcrumb */}
      <div className="car-details-header">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/cars">Used Cars</Link>
            <span>/</span>
            <span>{car.brand} {car.model}</span>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="car-details-content">
          {/* Image Gallery */}
          <div className="car-gallery">
            <div className="main-image">
              <img src={car.images[activeImage]} alt={`${car.brand} ${car.model}`} />
              {car.has360View && (
                <button className="view-360-btn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                    <path d="M2 12h20" />
                  </svg>
                  360° View
                </button>
              )}
              <div className="image-badges">
                <span className="badge badge-status">{car.status}</span>
              </div>
            </div>
            <div className="thumbnail-grid">
              {car.images.map((img, index) => (
                <button
                  key={index}
                  className={`thumbnail ${index === activeImage ? 'active' : ''}`}
                  onClick={() => setActiveImage(index)}
                >
                  <img src={img} alt={`View ${index + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Car Info */}
          <div className="car-info">
            {/* Title & Price */}
            <div className="car-title-section">
              <div className="brand-badge">{car.brand}</div>
              <h1>{car.model}</h1>
              <div className="car-meta">
                <span>{car.year}</span>
                <span>•</span>
                <span>{formatKm(car.mileage)} km</span>
                <span>•</span>
                <span>{car.fuelType}</span>
                <span>•</span>
                <span>{car.transmission}</span>
                {car.city && (
                  <>
                    <span>•</span>
                    <span>{car.city}</span>
                  </>
                )}
              </div>
              <div className="car-price-display">
                <span className="price-label">Price</span>
                <span className="price-amount">₹{formatPrice(car.price)}</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="car-cta-buttons">
              <button className="btn btn-primary" onClick={() => setShowEnquiry(true)}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Get Best Price
              </button>
              <button className="btn btn-whatsapp" onClick={shareOnWhatsApp}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                Chat on WhatsApp
              </button>
            </div>

            {/* Quick Info Cards */}
            <div className="quick-info-grid">
              <div className="quick-info-item">
                <span className="info-label">Owner</span>
                <span className="info-value">{car.owners || 'N/A'}</span>
              </div>
              <div className="quick-info-item">
                <span className="info-label">Registration</span>
                <span className="info-value">{car.registration || 'N/A'}</span>
              </div>
              <div className="quick-info-item">
                <span className="info-label">Insurance</span>
                <span className="info-value">{car.insurance || 'N/A'}</span>
              </div>
              <div className="quick-info-item">
                <span className="info-label">Color</span>
                <span className="info-value">{car.color || 'N/A'}</span>
              </div>
            </div>

            {/* Description */}
            {car.description && (
              <div className="car-description">
                <h3>About This Car</h3>
                <p>{car.description}</p>
              </div>
            )}

            {/* Features - Conditional */}
            {car.features && car.features.length > 0 && (
              <div className="car-features">
                <h3>Features</h3>
                <div className="features-grid">
                  {car.features.map((feature, index) => (
                    <div key={index} className="feature-item">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Specifications - Conditional */}
            {car.specifications && Object.keys(car.specifications).length > 0 && (
              <div className="car-specifications">
                <h3>Specifications</h3>
                <div className="specs-grid">
                  {Object.entries(car.specifications).map(([key, value]) => (
                    <div key={key} className="spec-row">
                      <span className="spec-key">{key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}</span>
                      <span className="spec-value">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Similar Cars */}
        {similarCars.length > 0 && (
          <div className="similar-cars-section">
            <h2>Similar Cars You May Like</h2>
            <div className="similar-cars-grid">
              {similarCars.map((similarCar) => (
                <Link to={`/cars/${similarCar.id}`} key={similarCar.id} className="car-card">
                  <div className="car-image-wrapper">
                    <img src={similarCar.images && similarCar.images.length > 0 ? similarCar.images[0] : '/placeholder-car.jpg'} alt={`${similarCar.brand} ${similarCar.model}`} className="car-image" />
                    <div className="car-badges">
                      <span className="badge badge-status">{similarCar.status || 'Used'}</span>
                    </div>
                  </div>
                  <div className="car-details">
                    <h3 className="car-model">{similarCar.model}</h3>
                    <div className="car-specs">
                      <span>{similarCar.year}</span>
                      <span>•</span>
                      <span>{formatKm(similarCar.mileage)} km</span>
                    </div>
                    <div className="car-price-section">
                      <span className="price-value">₹{formatPrice(similarCar.price)}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Enquiry Modal */}
      {showEnquiry && (
        <div className="enquiry-modal" onClick={() => setShowEnquiry(false)}>
          <div className="enquiry-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowEnquiry(false)}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <h2>Enquire About This Car</h2>
            <p className="enquiry-car">{car.brand} {car.model} • ₹{formatPrice(car.price)}</p>
            <form onSubmit={handleEnquiry}>
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="Enter your name" required />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="Enter your phone number" required />
              </div>
              <div className="form-group">
                <label>Message (Optional)</label>
                <textarea placeholder="Any specific questions?"></textarea>
              </div>
              <button type="submit" className="btn btn-primary submit-btn">Send Enquiry</button>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default CarDetailsPage
