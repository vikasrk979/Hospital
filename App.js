import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate
} from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Appointment from "./pages/Appointment";
import AdminDashboard from "./pages/AdminDashboard";
import Billing from "./pages/Billing";
import PatientSignup from "./pages/PatientSignup";
import Signin from "./pages/signin";
import AppointmentHistory from "./pages/AppointmentHistory";
import AdminReport from "./pages/AdminReport";

function AppWrapper() {

  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);

  const addAppointment = (appointment) => {
    setAppointments([...appointments, appointment]);
  };

  const location = useLocation();

  const isLoggedIn = localStorage.getItem("currentPatient");

  // Hide layout on login & signup pages
  const hideLayout =
    location.pathname === "/" ||
    location.pathname === "/signin" ||
    location.pathname === "/patient-signup";

  return (
    <>
      {!hideLayout && <Navbar />}
      <div className="layout">
        
        <div className="content">
          <Routes>

            {/* FIRST PAGE */}
            <Route
              path="/"
              element={
                isLoggedIn ? <Navigate to="/home" /> : <Signin />
              }
            />

            <Route
              path="/signin"
              element={
                isLoggedIn ? <Navigate to="/home" /> : <Signin />
              }
            />

            {/* SIGNUP */}
            <Route
              path="/patient-signup"
              element={
                isLoggedIn ? <Navigate to="/home" /> : <PatientSignup />
              }
            />

            {/* PROTECTED HOME */}
            <Route
              path="/home"
              element={
                isLoggedIn ? <Home /> : <Navigate to="/signin" />
              }
            />

            {/* PROTECTED OTHER PAGES */}
            <Route
              path="/doctors"
              element={
                isLoggedIn
                  ? <Doctors setSelectedDoctor={setSelectedDoctor} />
                  : <Navigate to="/signin" />
              }
            />

            <Route
              path="/appointment"
              element={
                isLoggedIn ? (
                  <Appointment
                    selectedDoctor={selectedDoctor}
                    addAppointment={addAppointment}
                  />
                ) : (
                  <Navigate to="/signin" />
                )
              }
            />

            <Route
              path="/admin"
              element={
                isLoggedIn
                  ? <AdminDashboard appointments={appointments} />
                  : <Navigate to="/signin" />
              }
            />

            <Route
              path="/admin-report"
              element={
                isLoggedIn
                  ? <AdminReport appointments={appointments} />
                  : <Navigate to="/signin" />
              }
            />

            <Route
              path="/billing"
              element={
                isLoggedIn
                  ? <Billing appointments={appointments} />
                  : <Navigate to="/signin" />
              }
            />

            <Route
              path="/history"
              element={
                isLoggedIn
                  ? <AppointmentHistory />
                  : <Navigate to="/signin" />
              }
            />

          </Routes>
        </div>
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;