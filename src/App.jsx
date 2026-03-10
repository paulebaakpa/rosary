// src/App.jsx
import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import "./App.css";

import chantMusic from "./assets/chant.mp3";
import headerImage from "./assets/virgin-mary.jpeg";

// Pages / Components
import DivineMercy from "./pages/DivineMercy";

function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentBead, setCurrentBead] = useState(0);
  const [mystery, setMystery] = useState("");
  const [expanded, setExpanded] = useState({});
  const [musicOn, setMusicOn] = useState(false);

  const audioRef = useRef(null);

  const beadPrayers = [
    "Sign of the Cross ✝️",
    "Our Father",
    "Hail Mary 1",
    "Hail Mary 2",
    "Hail Mary 3",
    "Hail Mary 4",
    "Hail Mary 5",
    "Hail Mary 6",
    "Hail Mary 7",
    "Hail Mary 8",
    "Hail Mary 9",
    "Hail Mary 10",
    "Glory Be",
    "Fatima Prayer"
  ];


  const allMysteries = {
    Joyful: [
      "The Annunciation",
      "The Visitation",
      "The Nativity",
      "The Presentation",
      "The Finding in the Temple"
    ],
    Sorrowful: [
      "The Agony in the Garden",
      "The Scourging at the Pillar",
      "The Crowning with Thorns",
      "The Carrying of the Cross",
      "The Crucifixion"
    ],
    Glorious: [
      "The Resurrection",
      "The Ascension",
      "The Descent of the Holy Spirit",
      "The Assumption",
      "The Coronation of Mary"
    ],
    Luminous: [
      "The Baptism of Jesus",
      "The Wedding at Cana",
      "The Proclamation of the Kingdom",
      "The Transfiguration",
      "The Institution of the Eucharist"
    ]
  };

  // Set today's mystery
  useEffect(() => {
    const today = new Date().getDay();
    const weekdayMysteries = {
      0: "Glorious",
      1: "Joyful",
      2: "Sorrowful",
      3: "Glorious",
      4: "Luminous",
      5: "Sorrowful",
      6: "Joyful"
    };
    const todayMystery = weekdayMysteries[today];
    setMystery(todayMystery);
    setExpanded({ [todayMystery]: true });
  }, []);

  // Dark mode persistence
  useEffect(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved) setDarkMode(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  // Music control
  useEffect(() => {
    if (!audioRef.current) return;

    if (musicOn) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [musicOn]);

  const handleBeadClick = (index) => setCurrentBead(index + 1);
  const nextBead = () => {
    if (currentBead < beadPrayers.length - 1) {
      setCurrentBead(currentBead + 1);
    }
  };

  const resetBeads = () => setCurrentBead(0);
  const toggleAccordion = (key) =>
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <>
      <header className="header">
        <div className="header-content">
          <div className="header-text">
            <h1>Holy Rosary App</h1>
            <p>Pray. Reflect. Grow closer to God.</p>
          </div>
          <img src={headerImage} alt="Virgin Mary" className="header-avatar" />
        </div>
      </header>

      <div className="container">
        <audio ref={audioRef} src={chantMusic} loop />

        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <Link to="/divine-mercy">
            <button>Divine Mercy Chaplet</button>
          </Link>
        </div>

        <h2>📿 Today's Mystery</h2>
        <p style={{ textAlign: "center" }}>{mystery} Mysteries</p>

        <h2>🔔 Current Prayer</h2>
        <p style={{ textAlign: "center", fontWeight: "bold", marginBottom: "20px" }}>
          {beadPrayers[currentBead]}
        </p>

        <div className="beads">
          {beadPrayers.map((_, index) => (
            <div
              key={index}
              className={`bead ${index < currentBead ? "active" : ""}`}
              onClick={() => handleBeadClick(index)}
            />
          ))}
        </div>

        <div style={{ textAlign: "center" }}>
          <button onClick={nextBead}>Next</button>
          <button onClick={resetBeads}>Reset</button>
        </div>

        <div className="toggle-container">
          <label>
            🎵 Chant Music
            <input
              type="checkbox"
              checked={musicOn}
              onChange={() => setMusicOn(!musicOn)}
            />
          </label>
        </div>

        <div className="toggle-container">
          <label>
            🌙 Dark Mode
            <input
              type="checkbox"
              checked={darkMode}
              onChange={() => setDarkMode(!darkMode)}
            />
          </label>
        </div>

        <h2>📖 All Mysteries</h2>
        {Object.entries(allMysteries).map(([key, list]) => (
          <div key={key} className="accordion-item">
            <div
              className="accordion-header"
              onClick={() => toggleAccordion(key)}
            >
              <h3>{key} Mysteries</h3>
              <span>{expanded[key] ? "−" : "+"}</span>
            </div>
            {expanded[key] && (
              <ul className="prayer-list accordion-body">
                {list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>

      <footer>
        ✝️ Built with devotion • Holy Rosary Meditation App
      </footer>
    </>
  );
}

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/divine-mercy" element={<DivineMercy />} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;