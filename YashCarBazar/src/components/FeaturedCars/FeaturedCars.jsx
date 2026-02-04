import './FeaturedCars.css'

const FeaturedCars = () => {
  // Sample car data - will be replaced with Firebase data later
  const featuredCars = [
    {
      id: 1,
      brand: 'HYUNDAI',
      model: 'ELITE i20 ASTA MT',
      year: 2016,
      fuelType: 'Diesel',
      kmDriven: 66000,
      price: 470000,
      image: '/cars/elite-i20.jpg',
      has360View: true,
      status: 'Used'
    },
    {
      id: 2,
      brand: 'TATA',
      model: 'HARRIER MT',
      year: 2019,
      fuelType: 'Diesel',
      kmDriven: 69000,
      price: 995000,
      image: '/cars/harrier.jpg',
      has360View: true,
      status: 'Used'
    },
    {
      id: 3,
      brand: 'MARUTI SUZUKI',
      model: 'EECO 5 STR AC',
      year: 2019,
      fuelType: 'Petrol',
      kmDriven: 72000,
      price: 370000,
      image: '/cars/eeco.jpg',
      has360View: true,
      status: 'Used'
    },
    {
      id: 4,
      brand: 'HYUNDAI',
      model: 'CRETA SX AMT',
      year: 2017,
      fuelType: 'Petrol',
      kmDriven: 71000,
      price: 680000,
      image: '/cars/creta.jpg',
      has360View: true,
      status: 'Used'
    },
    {
      id: 5,
      brand: 'HYUNDAI',
      model: 'VENUE 1.2 MT KAPPA',
      year: 2022,
      fuelType: 'Petrol',
      kmDriven: 44000,
      price: 675000,
      image: '/cars/venue.jpg',
      has360View: true,
      status: 'Used'
    },
    {
      id: 6,
      brand: 'HYUNDAI',
      model: 'GRANDi10 SPORTZ',
      year: 2021,
      fuelType: 'Petrol',
      kmDriven: 79000,
      price: 480000,
      image: '/cars/grandi10.jpg',
      has360View: true,
      status: 'Used'
    }
  ]

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN').format(price)
  }

  const formatKm = (km) => {
    return new Intl.NumberFormat('en-IN').format(km)
  }

  return (
    <section className="featured-cars section">
      <div className="container">
        {/* Section Header */}
        <div className="featured-header">
          <div className="featured-header-text">
            <h2 className="section-title">Featured Used Cars</h2>
            <p className="section-subtitle">
              Handpicked vehicles that meet our strict quality standards. Verified, inspected,
              and ready for the road.
            </p>
          </div>
          <a href="/cars" className="btn btn-secondary view-all-btn">
            View Inventory
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"/>
              <path d="m12 5 7 7-7 7"/>
            </svg>
          </a>
        </div>

        {/* Cars Grid */}
        <div className="cars-grid">
          {featuredCars.map((car) => (
            <a href={`/cars/${car.id}`} key={car.id} className="car-card">
              {/* Car Image */}
              <div className="car-image-wrapper">
                <img src={car.image} alt={`${car.brand} ${car.model}`} className="car-image" />
                
                {/* Badges */}
                <div className="car-badges">
                  <span className="badge badge-status">{car.status}</span>
                  {car.has360View && (
                    <span className="badge badge-360">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
                        <path d="M2 12h20"/>
                      </svg>
                      360° VIEW
                    </span>
                  )}
                </div>

                {/* Brand Tag */}
                <div className="car-brand-tag">{car.brand}</div>
              </div>

              {/* Car Details */}
              <div className="car-details">
                <h3 className="car-model">{car.model}</h3>
                
                {/* Specs */}
                <div className="car-specs">
                  <div className="spec-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                      <line x1="16" y1="2" x2="16" y2="6"/>
                      <line x1="8" y1="2" x2="8" y2="6"/>
                      <line x1="3" y1="10" x2="21" y2="10"/>
                    </svg>
                    <span>{car.year}</span>
                  </div>
                  <div className="spec-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 4h6v6"/>
                      <path d="M4 20 20 4"/>
                      <path d="M4 4v6h6"/>
                      <path d="m4 10 6-6"/>
                    </svg>
                    <span>{car.fuelType}</span>
                  </div>
                  <div className="spec-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    <span>{formatKm(car.kmDriven)} km</span>
                  </div>
                </div>

                {/* Price */}
                <div className="car-price-section">
                  <span className="price-label">Price</span>
                  <span className="price-value">₹{formatPrice(car.price)}</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mobile-view-all">
          <a href="/cars" className="btn btn-primary">
            View All Cars
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"/>
              <path d="m12 5 7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}

export default FeaturedCars
