import React, { useState, useEffect } from 'react';

const CountUp = ({ end, duration = 2, separator = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      
      // easeOutQuart
      const easeProgress = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeProgress * end));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [end, duration]);

  const formattedCount = separator 
    ? count.toString().replace(/\B(?=(\d{3})+(?!\d))/g, separator)
    : count;

  return <span>{formattedCount}</span>;
};

export default CountUp;
