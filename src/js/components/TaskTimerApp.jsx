import React, { useState, useEffect } from "react";

const TaskTimerApp = () => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);

    return () => clearInterval(interval); // Limpieza al desmontar
  }, []);

 
  const formattedSeconds = seconds.toString().padStart(6, '0');

  return (
    <div className="counter-body">
      {/* Icono del reloj */}
      <div className="digit-card clock-icon">
        <i className="far fa-clock"></i>
      </div>

      {}
      {formattedSeconds.split('').map((digit, index) => (
        <div key={index} className="digit-card">
          {digit}
        </div>
      ))}
    </div>
  );
};

export default TaskTimerApp;