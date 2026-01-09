import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AutoModal from "./AutoModal";
import "./Dashboard.css";

export default function Dashboard() {
  const [showPanel, setShowPanel] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const navigate = useNavigate(); // <-- for navigation

  
  const particles = Array.from({ length: 40 }).map(() => ({
    top: Math.random() * 100 + "vh",
    left: Math.random() * 100 + "vw",
    size: Math.random() * 3 + 1 + "px",
    duration: Math.random() * 20 + 10 + "s",
  }));

  return (
    <div className="dash-page">
      {}
      <div className="particles">
        {particles.map((p, i) => (
          <span
            key={i}
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
            }}
          />
        ))}
      </div>

      {}
      <header className="top-bar">
        <div className="left-top">
          <div
            className="hamburger"
            onClick={() => setShowPanel(!showPanel)}
          >
            ☰
          </div>
          <div className="logo-text">
            <div className="logo-circle">AG</div>
            <span>ADVantage Gen</span>
          </div>
        </div>

        <div className="profile">👤</div>
      </header>

      <div className={`side-panel ${showPanel ? "open" : ""}`}>
  <button
    onClick={() => {
      navigate("/home");
      setShowPanel(false); 
    }}
  >
    Home
  </button>
  <button
    onClick={() => {
      setShowAbout(true);
      setShowPanel(false); 
    }}
  >
    About Advantage Gen
  </button>
</div>

      {}
      {!showResult ? (
        <div className="prompt-area">
          <textarea placeholder="Describe what you want to generate..." />

          <div className="controls">
            <select>
              <option>Instagram</option>
              <option>Facebook</option>
              <option>X</option>
              <option>LinkedIn</option>
            </select>

            <select>
              <option>Square</option>
              <option>Vertical</option>
              <option>Horizontal</option>
            </select>
          </div>

          <button className="generate" onClick={() => setShowResult(true)}>
            Generate
          </button>
        </div>
      ) : (
        <div className="result-overlay">
          <img src="https://via.placeholder.com/400x400" alt="output" />
          <div className="actions">
            <button>Download</button>
            <button>Edit</button>
            <button className="close" onClick={() => setShowResult(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      {showAbout && <AutoModal onClose={() => setShowAbout(false)} />}
    </div>
  );
}
