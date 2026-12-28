"use client";

import React, { useRef, useState, useEffect } from "react";

function FocusTimer() {
  const [duration] = useState(25 * 60);
  const [remaining, setRemaining] = useState(25 * 60);
  const [status, setStatus] = useState("idle");

  const endTime = useRef(null);

  // Start or resume timer
  const startTimer = () => {
    if (remaining <= 0) return;

    endTime.current = Date.now() + remaining * 1000;
    setStatus("running");
  };

  // Pause timer
  const pauseTimer = () => {
    const secondsLeft = Math.ceil((endTime.current - Date.now()) / 1000);

    const updatedRemaining = Math.max(0, secondsLeft);

    setRemaining(updatedRemaining);
    setStatus(updatedRemaining === 0 ? "completed" : "paused");
  };

  // Reset timer
  const resetTimer = () => {
    endTime.current = null;
    setRemaining(duration);
    setStatus("idle");
  };

  // Countdown logic
  useEffect(() => {
    if (status !== "running") return;

    const updateTimer = () => {
      const secondsLeft = Math.max(
        0,
        Math.ceil((endTime.current - Date.now()) / 1000),
      );

      setRemaining(secondsLeft);

      if (secondsLeft === 0) {
        setStatus("completed");
      }
    };

    updateTimer();

    const interval = setInterval(updateTimer, 250);

    return () => clearInterval(interval);
  }, [status]);

  // Convert seconds into minutes and seconds
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  return (
    <>
      <div className="flex  flex-col  justify-center items-center">
        <h1 className="text-9xl  font-app text-shadow-lg p">
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </h1>

        {/* <p>Status: {status}</p> */}
      </div>
      <div className="bg-gray-500/20 flex justify-between w-60 rounded-4xl py-2 px-2 mt-5">
        {status !== "running" && status !== "completed" && (
          <button
            className="rounded-full bg-blue-300/5 hover:bg-blue-300/30  px-4 py-2"
            onClick={startTimer}
          >
            {status === "paused" ? "Resume" : "Start"}
          </button>
        )}

        {status === "running" && (
          <button
            className="rounded-full bg-blue-300/5 hover:bg-blue-300/30  px-4 py-2"
            onClick={pauseTimer}
          >
            Pause
          </button>
        )}

        <button
          className="rounded-full bg-blue-300/5 hover:bg-blue-300/30  px-4 py-2"
          onClick={resetTimer}
        >
          Reset
        </button>
        <button
          className="rounded-full bg-blue-300/5 hover:bg-blue-300/30  px-4 py-2"
          onClick={resetTimer}
        >
          Save
        </button>

        {status === "completed" && (
          <p>Congratulations! Focus session completed!</p>
        )}
      </div>
    </>
  );
}

export default FocusTimer;
