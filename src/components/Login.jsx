import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true); 

  return (
    <div className={`auth-page ${isLogin ? "login-mode" : "signup-mode"}`}>

      {}
      <div className="neon-lines">
        {Array.from({ length: 7 }).map((_, i) => (
          <span
            key={i}
            className={`line ${i % 2 === 0 ? "ltr" : "rtl"}`}
          />
        ))}
      </div>

      {}
      <div className="auth-container">

        {}
        <div className="overlay-panel">
          {!isLogin ? (
            <>
              <h1>Welcome Back!</h1>
              <p>Already have an account?</p>
              <button onClick={() => setIsLogin(true)}>
                Login
              </button>
            </>
          ) : (
            <>
              <h1>Hello, Welcome!</h1>
              <p>Don’t have an account?</p>
              <button onClick={() => setIsLogin(false)}>
                Sign Up
              </button>
            </>
          )}
        </div>

        {}
        <div className="form-panel">
          {isLogin ? (
            <>
              <h2>Login</h2>
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Password" />
              <button
                className="primary"
                onClick={() => navigate("/dashboard")}
              >
                Login
              </button>
            </>
          ) : (
            <>
              <h2>Sign Up</h2>
              <input type="text" placeholder="Username" />
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Password" />
              <button className="primary">
                Create Account
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
}
