import { Link } from 'react-router-dom'
import './AboutPage.css'

const AboutPage = () => {
  const stats = [
    { number: '500+', label: 'Cars Sold' },
    { number: '10+', label: 'Years Experience' },
    { number: '1000+', label: 'Happy Customers' },
    { number: '4.9', label: 'Google Rating' }
  ]

  const values = [
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          <polyline points="9 12 11 14 15 10"/>
        </svg>
      ),
      title: 'Trust & Transparency',
      description: 'We believe in complete transparency. Every car comes with verified documents and complete history.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
      ),
      title: 'Quality First',
      description: 'Each vehicle goes through a rigorous 150+ point inspection before being listed in our showroom.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      title: 'Customer Centric',
      description: 'Your satisfaction is our priority. We offer post-sale support and assistance with all paperwork.'
    },
    {
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="1" x2="12" y2="23"/>
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
        </svg>
      ),
      title: 'Best Prices',
      description: 'Competitive pricing with flexible financing options. We help you find the best deals available.'
    }
  ]

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
          <h1>About Yash Car Bazaar</h1>
          <p>Your trusted destination for quality pre-owned vehicles in Gorakhpur since 2014</p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <span className="section-badge">Our Story</span>
              <h2>A Decade of Excellence in Pre-Owned Cars</h2>
              <p>
                Yash Car Bazaar was founded in 2014 with a simple mission: to make buying a pre-owned 
                car as trustworthy and hassle-free as buying a new one. What started as a small 
                showroom in Gorakhpur has grown into the region's most trusted name in used cars.
              </p>
              <p>
                Our founder, Yash, saw the challenges people faced when buying used cars - hidden 
                defects, unclear history, and unreliable sellers. He built Yash Car Bazaar on the 
                principles of transparency, quality, and customer satisfaction.
              </p>
              <p>
                Today, we've helped over 1000 families find their perfect vehicle. Every car in 
                our showroom is handpicked, thoroughly inspected, and comes with complete documentation. 
                We're not just selling cars; we're building lasting relationships.
              </p>
            </div>
            <div className="story-image">
              <div className="owner-card">
                <div className="owner-image">
                  <img src="/owner.jpg" alt="Yash - Founder" />
                </div>
                <div className="owner-info">
                  <h3>Yash</h3>
                  <p>Founder & CEO</p>
                  <blockquote>
                    "Every customer who walks through our doors becomes family. 
                    We're committed to finding them the perfect car at the right price."
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Our Values</span>
            <h2>What We Stand For</h2>
            <p>The principles that guide everything we do</p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <div key={index} className="value-card">
                <div className="value-icon">{value.icon}</div>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="about-services">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">What We Offer</span>
            <h2>Our Services</h2>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="1" y="3" width="15" height="13"/>
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                  <circle cx="5.5" cy="18.5" r="2.5"/>
                  <circle cx="18.5" cy="18.5" r="2.5"/>
                </svg>
              </div>
              <h3>Buy Pre-Owned Cars</h3>
              <p>Browse our collection of verified, quality-checked vehicles with complete transparency.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="17 1 21 5 17 9"/>
                  <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
                  <polyline points="7 23 3 19 7 15"/>
                  <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
                </svg>
              </div>
              <h3>Exchange Your Car</h3>
              <p>Trade in your old car and upgrade to a better one with our hassle-free exchange program.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="1" x2="12" y2="23"/>
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
                </svg>
              </div>
              <h3>Sell Your Car</h3>
              <p>Get the best price for your vehicle with instant evaluation and quick payment.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="5" width="20" height="14" rx="2"/>
                  <line x1="2" y1="10" x2="22" y2="10"/>
                </svg>
              </div>
              <h3>Easy Financing</h3>
              <p>Flexible EMI options with quick loan approvals through our banking partners.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Find Your Dream Car?</h2>
            <p>Visit our showroom or browse our collection online</p>
            <div className="cta-buttons">
              <Link to="/cars" className="btn btn-primary">View All Cars</Link>
              <Link to="/contact" className="btn btn-secondary">Contact Us</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
