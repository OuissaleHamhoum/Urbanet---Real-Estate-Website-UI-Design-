import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import './FAQ.css';

const FAQ = () => {
  const faqs = [
    {
      question: "How do I list my property on Urbanet?",
      answer: "Simply create an account, add your property details, and submit for verification."
    },
    {
      question: "Are the properties verified?",
      answer: "Yes, our team reviews and verifies every listing to ensure accurate information and prevent scams."
    },
    {
      question: "Can I schedule virtual tours?",
      answer: "Absolutely! Many listings offer 3D virtual tours directly on the page, and you can request a live guided video tour from our agents."
    },
    {
      question: "What payment methods are accepted?",
      answer: "We accept bank transfers, escrow payments, and work with top mortgage lenders to assist in financing options."
    },
    {
      question: "Can I work with a specific agent?",
      answer: "Yes, you can browse our agents directory on the About page and request to work with any of our lead specialists."
    },
    {
      question: "How often are the listings updated?",
      answer: "Our database is updated in real-time as properties are listed, sold, or rented, ensuring you see the most current listings."
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0); // Start with the first one open

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-grid">
          {/* Left Column: Heading and Contact Us Callout */}
          <div className="faq-left-column">
            <h2 className="faq-title">Frequently Asked Questions</h2>
            <p className="faq-subtitle">Answers to your real estate questions and concern</p>
            
            <div className="faq-contact-card">
              <h4>Still have a Questions?</h4>
              <p>We're here to help! Don't hesitate-ask away and get the answers you need.</p>
              <button className="faq-contact-btn" onClick={() => alert("Redirecting to support chat...")}>
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="faq-right-column">
            <div className="accordion-list">
              {faqs.map((faq, index) => {
                const isOpen = activeIndex === index;
                return (
                  <div 
                    key={index} 
                    className={`accordion-item ${isOpen ? 'open' : ''}`}
                  >
                    <button 
                      className="accordion-header"
                      onClick={() => handleToggle(index)}
                      aria-expanded={isOpen}
                    >
                      <span className="accordion-question">{faq.question}</span>
                      <span className="accordion-icon-wrapper">
                        {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                      </span>
                    </button>
                    <div className="accordion-body">
                      <div className="accordion-content">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
