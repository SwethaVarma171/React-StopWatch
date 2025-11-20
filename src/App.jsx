import React, { useState, useRef, useEffect } from "react";

const App = () => {
  // state
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);

  // track running state (this controls button text)
  const [isRunning, setIsRunning] = useState(false);

  // interval reference (to store interval ID)
  const intervalRef = useRef(null);

  // format numbers
  const format = (num) => num.toString().padStart(2, "0");

  // Toggle Start/Pause
  const handleToggle = () => {
    if (isRunning) {
      // Pause timer
      clearInterval(intervalRef.current);
      intervalRef.current = null;
      setIsRunning(false);
    } else {
      // Start timer
      intervalRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s + 1 === 60) {
            setMinutes((m) => {
              if (m + 1 === 60) {
                setHours((h) => h + 1);
                return 0;
              }
              return m + 1;
            });
            return 0;
          }
          return s + 1;
        });
      }, 1000);

      setIsRunning(true);
    }
  };

  // Reset logic
  const handleReset = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;

    setIsRunning(false);
    setHours(0);
    setMinutes(0);
    setSeconds(0);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <section
      className=" shadow-xl w-full h-screen 
                 bg-gradient-to-b from-black to-gray-600 p-10  [box-shadow:inset_0_0_20px_5px_rgba(255,255,255,0.4)] "
    >
      {/* Timer display */}
      <div className="flex justify-center items-center gap-5 mb-10 mt-40">
        <div
          className="text-7xl bg-black rounded-xl w-40 h-40 flex items-center justify-center 
                     text-white [box-shadow:inset_0_0_20px_5px_rgba(255,255,255,0.4)]"
        >
          {format(hours)}
        </div>

        <div
          className="text-7xl bg-black rounded-xl w-40 h-40 flex items-center justify-center 
                     text-white [box-shadow:inset_0_0_20px_5px_rgba(255,255,255,0.4)]"
        >
          {format(minutes)}
        </div>

        <div
          className="text-7xl bg-black rounded-xl w-40 h-40 flex items-center justify-center 
                     text-white [box-shadow:inset_0_0_20px_5px_rgba(255,255,255,0.4)]"
        >
          {format(seconds)}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-center gap-8 mb-10">

        {/* Toggle Start/Pause */}
        <button
          onClick={handleToggle}
          className="w-40 h-12 rounded-3xl text-xl font-medium bg-blue-500 text-white cursor-pointer"
        >
          {isRunning ? "Pause" : "Start"}
        </button>

        {/* Reset */}
        <button
          onClick={handleReset}
          className="w-28 h-12 rounded-3xl text-xl font-medium bg-blue-500 text-white cursor-pointer"
        >
          Reset
        </button>
      </div>
    </section>
  );
};

export default App;
