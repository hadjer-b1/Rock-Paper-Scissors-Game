import React, { useState, useEffect, useRef } from "react";
import { HiVolumeUp, HiVolumeOff } from "react-icons/hi";
import Hero from "./main/hero";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [muted, setMuted] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const activeSoundsRef = useRef([]);

  const playSound = (src) => {
    const audio = new Audio(src);
    audio.volume = volume;
    audio.muted = muted;
    audio.play();
    activeSoundsRef.current.push(audio);
    audio.onended = () => {
      activeSoundsRef.current = activeSoundsRef.current.filter(
        (a) => a !== audio
      );
    };
  };

  useEffect(() => {
    activeSoundsRef.current.forEach((audio) => {
      audio.muted = muted;
    });
  }, [muted]);

  useEffect(() => {
    activeSoundsRef.current.forEach((audio) => {
      audio.volume = volume;
    });
  }, [volume]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="App">
      {loading ? (
        <div className="splash-screen fade-in"></div>
      ) : (
        <div className="fade-in">
          <h1 className="hero-title">
            <span className="rock-word">Rock</span>{" "}
            <span className="paper-word">Paper</span>{" "}
            <span className="scissors-word">Scissors</span>
          </h1>
          <Hero playSound={playSound} />
        </div>
      )}

      <div
        className="sound-controls"
        style={{ position: "absolute", top: 10, right: 100 }}
      >
        <button
          onClick={() => setMuted((prev) => !prev)}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            fontSize: "2rem",
            color: "#333",
          }}
        >
          {muted ? <HiVolumeOff /> : <HiVolumeUp />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
        />
      </div>
    </div>
  );
}

export default App;
