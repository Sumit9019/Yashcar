import './PopularBrands.css'

const PopularBrands = () => {
  const brands = [
    { id: 1, name: 'Maruti Suzuki', logo: '/brands/maruti.jpg' },
    { id: 2, name: 'Hyundai', logo: '/brands/hyundai.jpg' },
    { id: 3, name: 'Honda', logo: '/brands/honda.jpg' },
    { id: 4, name: 'Tata', logo: '/brands/tata.jpg' },
    { id: 5, name: 'Mahindra', logo: '/brands/mahindra.jpg' },
    { id: 6, name: 'Toyota', logo: '/brands/toyota.jpg' },
    { id: 7, name: 'Ford', logo: '/brands/ford.jpg' },
    { id: 8, name: 'Renault', logo: '/brands/renault.jpg' },
  ]

  return (
    <section className="popular-brands section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">Popular Brands</h2>
          <p className="section-subtitle">
            Trusted brands we deal in
          </p>
        </div>

        {/* Brands Grid */}
        <div className="brands-grid">
          {brands.map((brand) => (
            <a 
              href={`/cars?brand=${brand.name.toLowerCase().replace(' ', '-')}`} 
              key={brand.id} 
              className="brand-card"
            >
              <div className="brand-logo-wrapper">
                <img src={brand.logo} alt={brand.name} className="brand-logo" />
              </div>
              <span className="brand-name">{brand.name}</span>
            </a>
          ))}
        </div>

        {/* Scrolling Marquee for Mobile */}
        <div className="brands-marquee">
          <div className="marquee-track">
            {[...brands, ...brands].map((brand, index) => (
              <div key={`${brand.id}-${index}`} className="marquee-item">
                <img src={brand.logo} alt={brand.name} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default PopularBrands
