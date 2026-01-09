import { useNavigate } from "react-router-dom";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="futuristic-page">
      {}
      <div className="top-bar">
        <div className="top-left">
          <div className="logo-circle">⚡</div>
          <span className="brand-name">AdVantage Gen</span>
        </div>

        <button
            className="login-top-btn"
            onClick={() => navigate("/login")}>
            Login
        </button>
      </div>

      {}
      <div className="center-content">
        <h1>Welcome to AdVantage Gen</h1>
        <p className="subheading">
          AI-powered ad creation for modern brands
        </p>
      </div>

      {}
      <div className="features-bar">
        <div className="feature">⚡ Instant Ad Generation</div>
        <div className="feature">🎨 AI-Designed Creatives</div>
        <div className="feature">📊 Conversion Optimized</div>
      </div>
    </div>
  );
}

