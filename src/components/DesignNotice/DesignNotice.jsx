import React, { useState, useEffect } from 'react';
import './DesignNotice.css';

const DesignNotice = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  /*if (!isVisible) return null;

  return (
    <div className="design-notice">
      <div className="notice-content">
        <div className="notice-icon">
          <i className="fas fa-info-circle"></i>
        </div>
        <div className="notice-text">
          <h4>Design Preview Notice</h4>
          <p>
            These designs are for preview purposes only. 
            You can access the editable design file on the Design page.
          </p>
        </div>
        <button className="notice-close" onClick={() => setIsVisible(false)}>
          <i className="fas fa-times"></i>
        </button>
      </div>
    </div>
  );*/
  
};

export default DesignNotice;