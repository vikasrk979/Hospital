import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("currentPatient"));

  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentPatient");
    navigate("/signin");
  };

  return (
    <div style={navContainer}>
      <div style={logo}>CityCare</div>

      <div style={menu}>
        <NavItem to="/home" label="Home" current={location.pathname} />
        <NavItem to="/doctors" label="Doctors" current={location.pathname} />
        <NavItem to="/appointment" label="Appointment" current={location.pathname} />
        <NavItem to="/billing" label="Billing" current={location.pathname} />
        <NavItem to="/history" label="Appointment History" current={location.pathname} />
        <NavItem to="/admin-report" label="Admin Report" current={location.pathname} />

        {user && (
          <div style={{ position: "relative" }} ref={dropdownRef}>
            <div style={profileCircle} onClick={() => setOpen(!open)}>
              {user.name?.charAt(0).toUpperCase()}
            </div>

            {open && (
              <div style={dropdown}>
                <div style={profileHeader}>
                  <div style={avatarBig}>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p style={profileName}>{user.name}</p>
                    <p style={profileEmail}>{user.email}</p>
                  </div>
                </div>

                <button style={logoutBtn} onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function NavItem({ to, label, current }) {
  const active = current === to;

  return (
    <Link
      to={to}
      style={{
        ...link,
        borderBottom: active ? "2px solid white" : "2px solid transparent"
      }}
    >
      {label}
    </Link>
  );
}

const navContainer = {
  position: "sticky",
  top: "0",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "18px 50px",
  background: "rgba(0,119,182,0.7)",
  backdropFilter: "blur(15px)",
  color: "white",
  boxShadow: "0px 5px 20px rgba(0,0,0,0.2)",
  zIndex: "1000"
};

const logo = {
  fontSize: "26px",
  fontWeight: "bold",
  letterSpacing: "2px"
};

const menu = {
  display: "flex",
  gap: "22px",
  alignItems: "center"
};

const link = {
  color: "white",
  textDecoration: "none",
  fontSize: "15px",
  fontWeight: "500",
  padding: "8px 10px",
  transition: "0.3s ease"
};

const profileCircle = {
  width: "42px",
  height: "42px",
  borderRadius: "50%",
  background: "linear-gradient(45deg,#ffffff,#caf0f8)",
  color: "#0077b6",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: "bold",
  cursor: "pointer",
  fontSize: "18px",
  transition: "0.3s",
  boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
};

const dropdown = {
  position: "absolute",
  top: "60px",
  right: "0",
  width: "260px",
  background: "white",
  color: "black",
  borderRadius: "20px",
  boxShadow: "0px 20px 40px rgba(0,0,0,0.25)",
  padding: "20px",
  animation: "fadeIn 0.3s ease"
};

const profileHeader = {
  display: "flex",
  gap: "12px",
  alignItems: "center",
  marginBottom: "15px"
};

const avatarBig = {
  width: "50px",
  height: "50px",
  borderRadius: "50%",
  background: "#0077b6",
  color: "white",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "20px",
  fontWeight: "bold"
};

const profileName = {
  margin: "0",
  fontWeight: "bold"
};

const profileEmail = {
  margin: "0",
  fontSize: "13px",
  color: "gray"
};

const logoutBtn = {
  width: "100%",
  padding: "8px",
  background: "#e63946",
  color: "white",
  border: "none",
  borderRadius: "10px",
  cursor: "pointer"
};

export default Navbar;
