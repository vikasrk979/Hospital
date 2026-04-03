import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function PatientSignup() {
  const navigate = useNavigate();

  const [patient, setPatient] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value
    });
  };

  /* SIGNUP FUNCTION CONNECTED TO BACKEND */
  const handleSignup = async (e) => {
    e.preventDefault();

    try {

      const res = await fetch(
        "/api/patient/signup",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(patient)
        }
      );

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      alert("Registration Successful!");
      navigate("/signin");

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

      <div style={box}>
        <h1 style={title}>WEL COME</h1>
        <h1 style={title}>🏥 Patient Registration</h1>
        <p style={subtitle}>Create Your Account ✨</p>

        <form onSubmit={handleSignup}>

          <div style={inputGroup}>
            <input
              type="text"
              name="name"
              placeholder=" "
              onChange={handleChange}
              required
              style={input}
            />
            <label style={label}>Full Name</label>
          </div>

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
            Register
          </button>
        </form>

        <p style={text}>
          Already have account?
          <Link to="/signin" style={link}>
            Login Here
          </Link>
        </p>
      </div>
    </div>
  );
}

/* ===== STYLES ===== */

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
  fontWeight: "bold"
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
  right: "12px",
  top: "14px",
  cursor: "pointer",
  fontSize: "18px"
};

const btn = {
  width: "100%",
  padding: "14px",
  marginTop: "10px",
  borderRadius: "12px",
  border: "none",
  background: "white",
  color: "#0077b6",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer",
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

export default PatientSignup;
