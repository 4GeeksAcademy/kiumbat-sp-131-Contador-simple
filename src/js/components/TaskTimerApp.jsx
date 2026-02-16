import React, { useState, useEffect } from "react";

const TaskTimerApp = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval); 
  }, []);

  
  const handleReset = () => {
    setSeconds(0);
  };

  const formattedSeconds = seconds.toString().padStart(6, '0');

  return (
    <div className="app-container">
      <div className="counter-body">
        <div className="digit-card clock-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="50" height="120" fill="currentColor" class="bi bi-clock" viewBox="0 0 16 16">
            <path d="M8 3.5a.5.5 0 0 0-1 0V9a.5.5 0 0 0 .252.434l3.5 2a.5.5 0 0 0 .496-.868L8 8.71z"/>
            <path d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m7-8A7 7 0 1 1 1 8a7 7 0 0 1 14 0"/>
          </svg>
        </div>
        
        {formattedSeconds.split('').map((digit, index) => (
          <div key={index} className="digit-card">
            {digit}
          </div>
        ))} 
      </div>

      
      <div className="controls">
        <button className="btn btn-custom" onClick={handleReset}>
          Resetear
        </button>
      </div>
    </div>
  );
};

export default TaskTimerApp;