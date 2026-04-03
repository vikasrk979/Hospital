import React, { useEffect, useState } from "react";

function AdminReport() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("appointments")) || [];
    setAppointments(data);
  }, []);

  const formatDate = (value) => {
    if (!value) return "";
    if (value.length === 10) return value;
    const d = new Date(value);
    return d.toLocaleDateString("en-CA");
  };

  const today = new Date().toLocaleDateString("en-CA");

  const getStatus = (date) => {
    const formatted = formatDate(date);
    if (formatted < today) return "Completed";
    if (formatted === today) return "Ongoing";
    return "Booked";
  };

  const todayAppointments =
    appointments.filter(a => formatDate(a.date) === today);

  const completedAppointments =
    appointments.filter(a => formatDate(a.date) < today);

  const upcomingAppointments =
    appointments.filter(a => formatDate(a.date) > today);

  const totalRevenue =
    appointments.reduce((total, a) =>
      total + Number(a.fee || 500), 0);

  return (
    <div style={page}>
      <div style={overlay}></div>

      <div style={container}>
        <h1 style={title}>🏥 Hospital Admin Dashboard</h1>

        {/* SUMMARY CARDS */}
        <div style={cards}>
          <Card title="Total" value={appointments.length} color="#6a11cb" />
          <Card title="Today" value={todayAppointments.length} color="#11998e" />
          <Card title="Completed" value={completedAppointments.length} color="#38ef7d" />
          <Card title="Revenue" value={`₹${totalRevenue}`} color="#f7971e" />
        </div>

        {/* GRAPH */}
        <div style={graphBox}>
          <h2 style={{ marginBottom: "30px" }}>Appointments Overview</h2>
          <SimpleGraph
            total={appointments.length}
            today={todayAppointments.length}
            completed={completedAppointments.length}
            upcoming={upcomingAppointments.length}
          />
        </div>

        <Section
          title="Today Appointments"
          data={todayAppointments}
          formatDate={formatDate}
          getStatus={getStatus}
        />

        <Section
          title="Completed Appointments"
          data={completedAppointments}
          formatDate={formatDate}
          getStatus={getStatus}
        />

        <Section
          title="Upcoming Appointments"
          data={upcomingAppointments}
          formatDate={formatDate}
          getStatus={getStatus}
        />

      </div>
    </div>
  );
}

/* ================= GRAPH COMPONENT ================= */

function SimpleGraph({ total, today, completed, upcoming }) {

  const max = Math.max(total, today, completed, upcoming, 1);

  const barStyle = (value, color) => ({
    height: `${(value / max) * 200}px`,
    background: color,
    width: "60px",
    borderRadius: "10px",
    transition: "0.5s",
    boxShadow: "0 5px 15px rgba(0,0,0,0.4)"
  });

  return (
    <div style={graphContainer}>
      <div style={barItem}>
        <div style={barStyle(total, "#6a11cb")}></div>
        <p>Total</p>
      </div>

      <div style={barItem}>
        <div style={barStyle(today, "#11998e")}></div>
        <p>Today</p>
      </div>

      <div style={barItem}>
        <div style={barStyle(completed, "#38ef7d")}></div>
        <p>Completed</p>
      </div>

      <div style={barItem}>
        <div style={barStyle(upcoming, "#f7971e")}></div>
        <p>Upcoming</p>
      </div>
    </div>
  );
}

/* ================= TABLE SECTION ================= */

function Section({ title, data, formatDate, getStatus }) {
  return (
    <div style={tableBox}>
      <h2 style={tableTitle}>{title}</h2>

      <table style={table}>
        <thead>
          <tr style={headRow}>
            <th style={th}>Patient</th>
            <th style={th}>Doctor</th>
            <th style={th}>Date</th>
            <th style={th}>Time</th>
            <th style={th}>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.length > 0 ? (
            data.map((a, index) => (
              <tr key={index}>
                <td style={td}>{a.patient}</td>
                <td style={td}>{a.doctorName}</td>
                <td style={td}>{formatDate(a.date)}</td>
                <td style={td}>{a.time}</td>
                <td style={td}>
                  <span style={statusStyle(getStatus(a.date))}>
                    {getStatus(a.date)}
                  </span>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={td}>No Data</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

/* ================= CARD COMPONENT ================= */

function Card({ title, value, color }) {
  return (
    <div
      style={{
        ...card,
        background: `linear-gradient(135deg, ${color}, rgba(255,255,255,0.3))`
      }}
    >
      <h2 style={{ fontSize: "30px" }}>{value}</h2>
      <p>{title}</p>
    </div>
  );
}

/* ================= STATUS STYLE ================= */

const statusStyle = (status) => {
  if (status === "Completed")
    return { color: "#00ff99", fontWeight: "bold" };
  if (status === "Ongoing")
    return { color: "#ffd166", fontWeight: "bold" };
  return { color: "#4cc9f0", fontWeight: "bold" };
};

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  padding: "40px",
  position: "relative",
  backgroundImage:
    "url('https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1600&q=80')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  backgroundRepeat: "no-repeat"
};

const overlay = {
  position: "absolute",
  inset: 0,
  background: "rgba(0,0,0,0.65)",
  backdropFilter: "blur(5px)"
};

const container = {
  maxWidth: "1300px",
  margin: "auto",
  position: "relative",
  zIndex: 1
};

const title = {
  textAlign: "center",
  color: "#ffffff",
  marginBottom: "40px",
  fontSize: "40px",
  textShadow: "2px 4px 10px rgba(0,0,0,0.5)"
};

const cards = {
  display: "flex",
  gap: "25px",
  justifyContent: "center",
  flexWrap: "wrap"
};

const card = {
  padding: "30px",
  width: "240px",
  textAlign: "center",
  borderRadius: "20px",
  backdropFilter: "blur(20px)",
  boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
  color: "#fff",
  cursor: "pointer"
};

const graphBox = {
  marginTop: "60px",
  background: "rgba(255,255,255,0.2)",
  padding: "40px",
  borderRadius: "20px",
  backdropFilter: "blur(20px)",
  boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
  textAlign: "center",
  color: "#fff"
};

const graphContainer = {
  display: "flex",
  justifyContent: "space-around",
  alignItems: "flex-end",
  marginTop: "30px"
};

const barItem = {
  textAlign: "center",
  color: "#fff",
  fontWeight: "bold"
};

const tableBox = {
  marginTop: "60px",
  background: "rgba(255,255,255,0.2)",
  padding: "30px",
  borderRadius: "20px",
  backdropFilter: "blur(20px)",
  boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
  color: "#fff"
};

const tableTitle = {
  marginBottom: "20px",
  fontSize: "22px"
};

const table = {
  width: "100%",
  borderCollapse: "collapse",
  color: "#fff"
};

const headRow = {
  background: "rgba(0,0,0,0.4)"
};

const th = {
  padding: "14px",
  textAlign: "left"
};

const td = {
  padding: "12px",
  borderBottom: "1px solid rgba(255,255,255,0.3)"
};

export default AdminReport;