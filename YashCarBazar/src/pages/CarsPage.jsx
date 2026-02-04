import { useState, useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './CarsPage.css'

const brands = ['Maruti Suzuki', 'Hyundai', 'Tata', 'Mahindra', 'Toyota', 'Honda', 'Kia', 'Volkswagen', 'Skoda', 'Renault']
const fuelTypes = ['Petrol', 'Diesel', 'CNG', 'Electric', 'Hybrid']
const priceRanges = [
  { label: 'Under ₹2 Lakh', min: 0, max: 200000 },
  { label: '₹2 - 5 Lakh', min: 200000, max: 500000 },
  { label: '₹5 - 10 Lakh', min: 500000, max: 1000000 },
  { label: '₹10 - 20 Lakh', min: 1000000, max: 2000000 },
  { label: 'Above ₹20 Lakh', min: 2000000, max: 100000000 }
]

const CarsPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedBrand, setSelectedBrand] = useState('')
  const [selectedFuel, setSelectedFuel] = useState('')
  const [priceRange, setPriceRange] = useState('')
  const [sortBy, setSortBy] = useState('newest')

  const [allCars, setAllCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/cars')
        const result = await response.json()
        if (result.success) {
          // Map backend data to frontend format if needed
          const mappedCars = result.data.cars.map(car => ({
            ...car,
            kmDriven: car.mileage, // backend stores kmDriven as mileage
            image: car.images && car.images.length > 0 ? car.images[0] : '/placeholder-car.jpg'
          }))
          setAllCars(mappedCars)
        } else {
          setError('Failed to fetch cars')
        }
      } catch (err) {
        console.error('Error fetching cars:', err)
        setError('Error connecting to server')
      } finally {
        setLoading(false)
      }
    }

    fetchCars()
  }, [])

  // Filter and sort cars
  const filteredCars = useMemo(() => {
    let result = allCars.filter(car => {
      const matchesSearch = car.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
        car.brand.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesBrand = !selectedBrand || car.brand === selectedBrand
      const matchesFuel = !selectedFuel || car.fuelType === selectedFuel

      let matchesPrice = true
      if (priceRange) {
        const range = priceRanges.find(r => r.label === priceRange)
        if (range) {
          matchesPrice = car.price >= range.min && car.price < range.max
        }
      }

      return matchesSearch && matchesBrand && matchesFuel && matchesPrice
    })

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'year-new':
        result.sort((a, b) => b.year - a.year)
        break
      case 'km-low':
        result.sort((a, b) => a.kmDriven - b.kmDriven)
        break
      default:
        // Default to newest first (using createdAt)
        result.sort((a, b) => {
          if (a.createdAt && b.createdAt) {
            return new Date(b.createdAt) - new Date(a.createdAt);
          }
          return 0;
        });
        break;
    }

    return result
  }, [allCars, searchTerm, selectedBrand, selectedFuel, priceRange, sortBy])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN').format(price)
  }

  const formatKm = (km) => {
    return new Intl.NumberFormat('en-IN').format(km)
  }

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedBrand('')
    setSelectedFuel('')
    setPriceRange('')
    setSortBy('newest')
  }

  return (
    <div className="cars-page">
      {/* Page Header */}
      <div className="cars-page-header">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Used Cars</span>
          </div>
          <h1>Used Cars in Gorakhpur</h1>
          <p>Browse our collection of verified and quality-checked used cars</p>
        </div>
      </div>

      <div className="container">
        {loading ? (
          <div className="loading-state" style={{ padding: '5rem', textAlign: 'center' }}>Loading cars...</div>
        ) : error ? (
          <div className="error-state" style={{ padding: '5rem', textAlign: 'center', color: 'red' }}>{error}</div>
        ) : (
          <div className="cars-page-content">
            {/* Filters Sidebar */}
            <aside className="filters-sidebar">
              <div className="filters-header">
                <h3>Filters</h3>
                <button className="clear-filters" onClick={clearFilters}>Clear All</button>
              </div>

              {/* Search */}
              <div className="filter-group">
                <label>Search</label>
                <div className="search-input">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search cars..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              {/* Brand Filter */}
              <div className="filter-group">
                <label>Brand</label>
                <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
                  <option value="">All Brands</option>
                  {brands.map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>

              {/* Fuel Type Filter */}
              <div className="filter-group">
                <label>Fuel Type</label>
                <select value={selectedFuel} onChange={(e) => setSelectedFuel(e.target.value)}>
                  <option value="">All Fuel Types</option>
                  {fuelTypes.map(fuel => (
                    <option key={fuel} value={fuel}>{fuel}</option>
                  ))}
                </select>
              </div>

              {/* Price Range Filter */}
              <div className="filter-group">
                <label>Price Range</label>
                <select value={priceRange} onChange={(e) => setPriceRange(e.target.value)}>
                  <option value="">All Prices</option>
                  {priceRanges.map(range => (
                    <option key={range.label} value={range.label}>{range.label}</option>
                  ))}
                </select>
              </div>

              {/* WhatsApp CTA */}
              <div className="filter-cta">
                <p>Can't find what you're looking for?</p>
                <a
                  href="https://wa.me/919935369111?text=Hi,%20I'm%20looking%20for%20a%20specific%20car"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Ask on WhatsApp
                </a>
              </div>
            </aside>

            {/* Cars Listing */}
            <div className="cars-listing">
              {/* Sort Bar */}
              <div className="sort-bar">
                <span className="results-count">{filteredCars.length} cars found</span>
                <div className="sort-select">
                  <label>Sort by:</label>
                  <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                    <option value="newest">Newest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="year-new">Year: Newest</option>
                    <option value="km-low">KM: Lowest</option>
                  </select>
                </div>
              </div>

              {/* Cars Grid */}
              {filteredCars.length > 0 ? (
                <div className="cars-grid-page">
                  {filteredCars.map((car) => (
                    <Link to={`/cars/${car.id}`} key={car.id} className="car-card">
                      {/* Car Image */}
                      <div className="car-image-wrapper">
                        <img src={car.image} alt={`${car.brand} ${car.model}`} className="car-image" />

                        {/* Price Badge */}
                        <div className="price-badge" style={{ position: 'absolute', top: '10px', left: '10px', background: '#dc2626', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '4px', fontWeight: '600', fontSize: '0.9rem', zIndex: '10' }}>
                          ₹ {formatPrice(car.price)}
                        </div>

                        {/* Badges */}
                        <div className="car-badges">
                          {/* Removing status badge as price is now the primary badge */}
                          {car.has360View && (
                            <span className="badge badge-360">
                              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                                <path d="M2 12h20" />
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
                        <div className="car-info-top">
                          <h3 className="car-model-title" style={{ color: '#dc2626', fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase', marginBottom: '0.2rem' }}>{car.model}</h3>
                          <h2 className="car-brand-title" style={{ fontSize: '1.25rem', fontWeight: '700', color: '#111827' }}>{car.brand}</h2>
                        </div>

                        {/* Specs */}
                        <div className="car-specs-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', margin: '1rem 0', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
                          <div className="spec-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                              <line x1="16" y1="2" x2="16" y2="6" />
                              <line x1="8" y1="2" x2="8" y2="6" />
                              <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                            <span style={{ fontSize: '0.875rem', color: '#4b5563' }}>{car.year}</span>
                          </div>
                          <div className="spec-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem', borderLeft: '1px solid #e5e7eb', borderRight: '1px solid #e5e7eb' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M14 4h6v6" />
                              <path d="M4 20 20 4" />
                              <path d="M4 4v6h6" />
                              <path d="m4 10 6-6" />
                            </svg>
                            <span style={{ fontSize: '0.875rem', color: '#4b5563' }}>{car.fuelType}</span>
                          </div>
                          <div className="spec-item" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4b5563" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="12" r="3" />
                              <path d="M3 12h1m16 0h1m-2-7h1m-1 14h1m-2-14h1m-1 14h1M5 5l.7.7m12.6 12.6.7.7M5 19l.7-.7m12.6-12.6.7-.7" />
                            </svg>
                            <span style={{ fontSize: '0.875rem', color: '#4b5563' }}>{car.transmission || 'Manual'}</span>
                          </div>
                        </div>

                        {/* View Details Button */}
                        <div className="car-action" style={{ marginTop: 'auto' }}>
                          <button className="btn-view-details" style={{ width: '100%', background: '#dc2626', color: 'white', padding: '0.75rem', borderRadius: '6px', fontWeight: '600', border: 'none', cursor: 'pointer', transition: 'background 0.2s' }}>
                            View Details
                          </button>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="no-cars-found">
                  <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                    <path d="M8 8l6 6" />
                    <path d="M14 8l-6 6" />
                  </svg>
                  <h3>No cars found</h3>
                  <p>Try adjusting your filters or search term</p>
                  <button className="btn btn-secondary" onClick={clearFilters}>Clear Filters</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CarsPage
