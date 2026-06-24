import React from 'react';
import './GettingStarted.css';

const GettingStarted = () => {
  const steps = [
    {
      number: "1",
      title: "Browse Listings",
      description: "Find diverse properties in Urbanet"
    },
    {
      number: "2",
      title: "Contact Agent",
      description: "Ask, schedule, and get tailored deals"
    },
    {
      number: "3",
      title: "Schedule Visits",
      description: "Pick a time, and our agents ensure a hassle-free viewing"
    },
    {
      number: "4",
      title: "Close the Deal",
      description: "Close your deal confidently with expert guidance"
    }
  ];

  return (
    <section className="getting-started-section">
      <div className="getting-started-container">
        <h2 className="getting-started-title">Getting Started With Urbanet</h2>
        
        <div className="steps-flow-wrapper">
          {steps.map((step, index) => (
            <React.Fragment key={index}>
              <div className="step-card">
                <div className="step-card-header">
                  <span className="step-badge">Step 0{step.number}</span>
                </div>
                <h3 className="step-card-title">{step.title}</h3>
                <p className="step-card-desc">{step.description}</p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="step-arrow-divider">
                  <span className="arrow-symbol">&rarr;</span>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GettingStarted;
