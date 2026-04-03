import React, { useEffect, useState } from "react";

function AppointmentHistory() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = () => {
    const saved = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(saved);
  };

  /* ================= STATUS LOGIC ================= */

  const getStatus = (date, currentStatus) => {
    if (currentStatus === "Cancelled") return "Cancelled";

    const todayDate = new Date();
    const appointmentDate = new Date(date);

    todayDate.setHours(0, 0, 0, 0);
    appointmentDate.setHours(0, 0, 0, 0);

    if (appointmentDate < todayDate) return "Completed";
    if (appointmentDate.getTime() === todayDate.getTime()) return "Ongoing";

    return "Upcoming";
  };

  const getStatusColor = (status) => {
    if (status === "Completed") return "#00c853";
    if (status === "Cancelled") return "#d50000";
    if (status === "Ongoing") return "#ff9800";
    return "#d1e332";
  };

  const deleteAppointment = (index) => {
    const updated = appointments.filter((_, i) => i !== index);
    localStorage.setItem("appointments", JSON.stringify(updated));
    setAppointments(updated);
  };

  const cancelAppointment = (index) => {
    const updated = [...appointments];
    updated[index].status = "Cancelled";
    localStorage.setItem("appointments", JSON.stringify(updated));
    setAppointments(updated);
  };

  return (
    <div style={pageBg}>
      <div style={overlay}></div>

      <div style={container}>
        <h1 style={title}>🏥 Appointment History</h1>

        {appointments.length === 0 ? (
          <h2 style={empty}>No Appointments Booked</h2>
        ) : (
          <div style={grid}>
            {appointments
              .sort((a, b) => new Date(b.date) - new Date(a.date))
              .map((a, index) => {
                const status = getStatus(a.date, a.status);

                return (
                  <div key={index} style={card}>
                    <img src={a.image} alt="doctor" style={img} />

                    <div style={details}>
                      <h2 style={doctor}>👨‍⚕ {a.doctorName}</h2>

                      <p><b>Specialist:</b> {a.specialist}</p>
                      <p><b>Experience:</b> {a.experience}</p>
                      <p><b>Patient:</b> {a.patient}</p>
                      <p><b>Date:</b> {a.date}</p>
                      <p><b>Time:</b> {a.time}</p>

                      <p
                        style={{
                          ...statusStyle,
                          color: getStatusColor(status),
                        }}
                      >
                        Status: {status}
                      </p>

                      <div style={btnGroup}>
                        {status !== "Cancelled" && (
                          <button
                            style={cancelBtn}
                            onClick={() => cancelAppointment(index)}
                          >
                            Cancel
                          </button>
                        )}

                        <button
                          style={deleteBtn}
                          onClick={() => deleteAppointment(index)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </div>
  );
}

/* ================= MODERN STYLES ================= */

const pageBg = {
  minHeight: "100vh",
  padding: "50px 30px",
  position: "relative",
  backgroundImage:
    "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat",
};

const overlay = {
  position: "absolute",
  inset: 0,
  background: "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55))",
  backdropFilter: "blur(5px)",
};

const container = {
  position: "relative",
  zIndex: 1,
  margin: "auto",
  maxWidth: "1300px",
};

const title = {
  textAlign: "center",
  color: "#ffffff",
  marginBottom: "50px",
  fontSize: "42px",
  textShadow: "2px 4px 15px rgba(0,0,0,0.6)",
};

const empty = {
  textAlign: "center",
  background: "rgba(255,255,255,0.2)",
  padding: "30px",
  width: "350px",
  margin: "auto",
  borderRadius: "20px",
  backdropFilter: "blur(20px)",
  color: "white",
  boxShadow: "0 15px 35px rgba(0,0,0,0.4)",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit,minmax(380px,1fr))",
  gap: "35px",
};

const card = {
  display: "flex",
  gap: "20px",
  background: "rgba(255,255,255,0.2)",
  padding: "25px",
  borderRadius: "25px",
  backdropFilter: "blur(25px)",
  boxShadow: "0 20px 40px rgba(0,0,0,0.4)",
  transition: "all 0.4s ease",
  color: "white",
};

const img = {
  width: "150px",
  height: "150px",
  borderRadius: "20px",
  objectFit: "cover",
  boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
};

const details = {
  fontSize: "15px",
};

const doctor = {
  color: "#90caf9",
  marginBottom: "10px",
};

const statusStyle = {
  fontWeight: "bold",
  fontSize: "18px",
  marginTop: "12px",
};

const btnGroup = {
  marginTop: "18px",
  display: "flex",
  gap: "12px",
};

const cancelBtn = {
  background: "linear-gradient(45deg,#ff9800,#ff5722)",
  color: "white",
  border: "none",
  padding: "9px 16px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

const deleteBtn = {
  background: "linear-gradient(45deg,#e53935,#b71c1c)",
  color: "white",
  border: "none",
  padding: "9px 16px",
  borderRadius: "10px",
  cursor: "pointer",
  fontWeight: "bold",
};

export default AppointmentHistory;