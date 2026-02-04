import { useState } from 'react'
import './FAQ.css'

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null)

  const faqs = [
    {
      id: 1,
      question: 'How is the RC transfer process handled?',
      answer: 'We handle the complete RC transfer process for you. Our team assists with all documentation, NOC from the bank (if applicable), and ensures smooth transfer of ownership. The process typically takes 15-30 days depending on the RTO workload. All charges are transparent with no hidden fees.'
    },
    {
      id: 2,
      question: 'Is car loan available for used cars?',
      answer: 'Yes, we provide easy car loan options through multiple banks and NBFCs. We assist with the entire loan process from application to disbursement. Loans are available for up to 5-7 years with competitive interest rates. Quick approval within 24-48 hours for eligible customers.'
    },
    {
      id: 3,
      question: 'Can I take a test drive before buying?',
      answer: 'Absolutely! We encourage all customers to take a test drive before making a purchase decision. Visit our showroom during business hours, and our team will arrange a test drive for any car you are interested in. Please carry a valid driving license.'
    },
    {
      id: 4,
      question: 'What documents are required to buy a used car?',
      answer: 'For buying a used car, you need: 1) Valid ID proof (Aadhaar/PAN/Passport), 2) Address proof, 3) 2 passport-size photographs, 4) Valid driving license. For loan cases, additional documents like income proof, bank statements, and salary slips may be required.'
    },
    {
      id: 5,
      question: 'Is price negotiable?',
      answer: 'Our prices are already competitive and transparent. However, we believe in fair dealing and are open to reasonable negotiations. Visit our showroom, inspect the car, and discuss with our team. We assure you the best value for your money.'
    }
  ]

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index)
  }

  return (
    <section className="faq section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Get answers to common questions
          </p>
        </div>

        {/* FAQ List */}
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div 
              key={faq.id} 
              className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            >
              <button 
                className="faq-question"
                onClick={() => toggleFaq(index)}
                aria-expanded={activeIndex === index}
              >
                <span>{faq.question}</span>
                <div className="faq-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m6 9 6 6 6-6"/>
                  </svg>
                </div>
              </button>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Still Have Questions */}
        <div className="faq-contact">
          <p>Still have questions?</p>
          <a 
            href="https://wa.me/919935369111?text=Hi,%20I%20have%20a%20question"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Ask on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

export default FAQ
