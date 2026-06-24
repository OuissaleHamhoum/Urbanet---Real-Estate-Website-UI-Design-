import React, { useState } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      text: "Owning a villa by Urbanet has been life-changing. The luxurious design, private pool, and stunning views make every day feel like a vacation. It's the perfect blend of elegance and comfort. Couldn't be happier with our investment!",
      author: "Tanya Rudwick",
      role: "Villa Owner"
    },
    {
      text: "The rental process with Urbanet was incredibly smooth. They found us a beautiful penthouse right in the heart of downtown that perfectly matched our budget and style. Highly recommend their professional team!",
      author: "Marcus Vance",
      role: "Penthouse Tenant"
    },
    {
      text: "Selling our home was stress-free thanks to the market expertise of the Urbanet team. They listed it beautifully, managed all showings, and got us an offer above asking price within a week!",
      author: "Sarah & David Glenn",
      role: "Former Homeowners"
    }
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials-section">
      <div className="testimonials-container">
        <div className="testimonial-card">
          <h2 className="testimonials-title">Hear From Our Satisfied Clients</h2>
          
          <div className="testimonial-content-wrapper">
            <p className="testimonial-text">
              "{testimonials[activeSlide].text}"
            </p>
            <div className="testimonial-author-info">
              <span className="author-name">{testimonials[activeSlide].author}</span>
              <span className="author-role">{testimonials[activeSlide].role}</span>
            </div>
          </div>

          <div className="testimonial-controls">
            <button className="control-arrow-btn prev" onClick={handlePrev} aria-label="Previous review">
              &larr;
            </button>
            <div className="slide-dots">
              {testimonials.map((_, index) => (
                <button 
                  key={index} 
                  className={`slide-dot ${activeSlide === index ? 'active' : ''}`}
                  onClick={() => setActiveSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
            <button className="control-arrow-btn next" onClick={handleNext} aria-label="Next review">
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
