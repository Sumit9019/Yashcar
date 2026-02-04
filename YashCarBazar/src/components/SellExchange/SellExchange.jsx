import './SellExchange.css'

const SellExchange = () => {
  const stats = [
    { id: 1, icon: '🏆', value: '20+', label: 'Years Experience' },
    { id: 2, icon: '🚗', value: '5000+', label: 'Cars Sold' },
    { id: 3, icon: '😊', value: '4500+', label: 'Happy Customers' },
    { id: 4, icon: '⭐', value: '4.8', label: 'Google Rating' }
  ]

  return (
    <section className="sell-exchange section">
      <div className="container">
        <div className="sell-exchange-wrapper">
          {/* Content */}
          <div className="sell-exchange-content">
            <h2 className="section-title">Sell or Exchange Your Old Car</h2>
            <p className="section-description">
              Get the best value for your old car. We offer instant valuation and hassle-free
              exchange with transparent pricing. Upgrade to your dream car today!
            </p>

            {/* CTA Buttons */}
            <div className="sell-exchange-buttons">
              <a 
                href="https://wa.me/919935369111?text=Hi,%20I%20want%20to%20get%20instant%20valuation%20for%20my%20car"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23"/>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
                Get Instant Valuation
              </a>
              <a 
                href="https://wa.me/919935369111?text=Hi,%20I%20want%20to%20exchange%20my%20old%20car"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 3h5v5"/>
                  <path d="M8 3H3v5"/>
                  <path d="M12 22v-8.3a4 4 0 0 0-1.172-2.872L3 3"/>
                  <path d="m15 9 6-6"/>
                </svg>
                Exchange Your Car
              </a>
            </div>

            {/* Stats */}
            <div className="sell-exchange-stats">
              {stats.map((stat) => (
                <div key={stat.id} className="stat-item">
                  <span className="stat-icon">{stat.icon}</span>
                  <span className="stat-value">{stat.value}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="sell-exchange-visual">
            <div className="visual-card">
              <div className="visual-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
                  <circle cx="7" cy="17" r="2"/>
                  <path d="M9 17h6"/>
                  <circle cx="17" cy="17" r="2"/>
                </svg>
              </div>
              <div className="visual-arrows">
                <div className="arrow arrow-up">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m18 15-6-6-6 6"/>
                  </svg>
                </div>
                <div className="arrow arrow-down">
                  <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </div>
              </div>
              <span className="visual-text">Hassle-Free Exchange</span>
            </div>

            {/* Decorative Elements */}
            <div className="exchange-decoration dec-1"></div>
            <div className="exchange-decoration dec-2"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SellExchange
