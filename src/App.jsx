import { useState, useEffect } from "react";
import { format } from "date-fns";
import "./App.css";

function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(false);

  useEffect(() => {
    // Update the clock every second.
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Clean up the timer when the component unmounts.
    return () => clearInterval(timer);
  }, []);

  const timeFormat = is24Hour ? "HH:mm:ss" : "hh:mm:ss";
  const formattedTime = format(currentTime, timeFormat);
  const period = format(currentTime, "a");

  const formattedDate = format(
    currentTime,
    "EEEE, MMMM do, yyyy"
  );

  return (
    <main className="clock-container">
      <div className="clock-card">

        <div className="top-label">
          <span className="status-dot"></span>
          LIVE DIGITAL CLOCK
        </div>

        <h1>Color Clock</h1>

        <p className="subtitle">
          Every second counts. Make yours meaningful.
        </p>

        <div className="time-display">
          <span>{formattedTime}</span>

          {!is24Hour && (
            <span className="period">{period}</span>
          )}
        </div>

        <div className="date-display">
          {formattedDate}
        </div>

        <button
          className="format-button"
          onClick={() => setIs24Hour(!is24Hour)}
        >
          Switch to {is24Hour ? "12-hour" : "24-hour"} format
        </button>

        <div className="clock-footer">
          <span>POWERED BY REACT</span>
          <span>DATE-FNS</span>
        </div>

      </div>
    </main>
  );
}

export default App;