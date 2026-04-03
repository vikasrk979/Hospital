import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Signin() {
  const navigate = useNavigate();

  const [login, setLogin] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setLogin({
      ...login,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(
        "/api/patient/signin",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(login)
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Invalid Email or Password");
        return;
      }

      localStorage.setItem(
        "currentPatient",
        JSON.stringify(data.user)
      );
      navigate("/home");
    } catch (error) {
      console.error(error);
      alert(
        "Cannot connect to backend (http://localhost:5000). Start backend with: npm.cmd start --prefix backend (or node backend/server.js)."
      );
    }
  };

  return (
    <div style={page}>
      <div style={overlay}></div>

      {/* Floating Medical Icons */}
      <div style={circle1}></div>
      <div style={circle2}></div>

      <div style={box}>
        <h1 style={title}>🏥 CityCare Hospital</h1>
        <p style={subtitle}>Welcome Back 👋</p>

        <form onSubmit={handleLogin}>
          <div style={inputGroup}>
            <input
              type="email"
              name="email"
              placeholder=" "
              onChange={handleChange}
              required
              style={input}
            />
            <label style={label}>Email Address</label>
          </div>

          <div style={inputGroup}>
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder=" "
              onChange={handleChange}
              required
              style={input}
            />
            <label style={label}>Password</label>

            <span
              onClick={() => setShowPassword(!showPassword)}
              style={eye}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <button type="submit" style={btn}>
            Sign In
          </button>
        </form>

        <p style={text}>
          New Patient?
          <Link to="/patient-signup" style={link}>
            Register Here
          </Link>
        </p>
      </div>
    </div>
  );
}

/* ===== ADVANCED HOSPITAL UI ===== */

const page = {
  height: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background:
    "linear-gradient(-45deg, #1e3c72, #2a5298, #00b4d8, #0077b6)",
  backgroundSize: "400% 400%",
  animation: "gradientMove 12s ease infinite",
  position: "relative",
  overflow: "hidden"
};

const overlay = {
  position: "absolute",
  width: "100%",
  height: "100%",
  backdropFilter: "blur(8px)"
};

/* Floating medical glow shapes */

const circle1 = {
  position: "absolute",
  width: "250px",
  height: "250px",
  background: "rgba(255,255,255,0.1)",
  borderRadius: "50%",
  top: "-50px",
  left: "-50px",
  animation: "float 6s ease-in-out infinite"
};

const circle2 = {
  position: "absolute",
  width: "200px",
  height: "200px",
  background: "rgba(255,255,255,0.08)",
  borderRadius: "50%",
  bottom: "-40px",
  right: "-40px",
  animation: "float 8s ease-in-out infinite"
};

const box = {
  width: "420px",
  padding: "45px",
  borderRadius: "25px",
  background: "rgba(255,255,255,0.15)",
  backdropFilter: "blur(20px)",
  boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
  textAlign: "center",
  color: "white",
  zIndex: "2"
};

const title = {
  fontSize: "28px",
  marginBottom: "10px",
  fontWeight: "bold",
  letterSpacing: "1px"
};

const subtitle = {
  fontSize: "14px",
  marginBottom: "30px",
  opacity: "0.9"
};

const inputGroup = {
  position: "relative",
  marginBottom: "25px"
};

const input = {
  width: "100%",
  padding: "14px 12px",
  borderRadius: "12px",
  border: "none",
  outline: "none",
  fontSize: "15px",
  background: "rgba(255,255,255,0.2)",
  color: "white"
};

const label = {
  position: "absolute",
  left: "12px",
  top: "-10px",
  fontSize: "12px",
  background: "rgba(0,0,0,0.4)",
  padding: "2px 8px",
  borderRadius: "6px"
};

const eye = {
  position: "absolute",
  right: "15px",
  top: "14px",
  cursor: "pointer",
  fontSize: "18px"
};

const btn = {
  width: "100%",
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  background: "white",
  color: "#0077b6",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
  transition: "0.3s",
  boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
};

const text = {
  marginTop: "20px",
  fontSize: "14px"
};

const link = {
  marginLeft: "6px",
  color: "#fff",
  fontWeight: "bold",
  textDecoration: "underline"
};

export default Signin;
