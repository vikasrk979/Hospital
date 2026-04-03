import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

function Billing() {
  const [billing, setBilling] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    loadBilling();
  }, []);

  const loadBilling = async () => {
    try {
      const res = await fetch("/api/billing");
      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to load billing data");
        return;
      }

      setBilling(data.billing || []);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Backend billing data is not available");
    }
  };

  const totalRevenue = billing.reduce((total, item) => {
    return total + Number(item.amount || 0);
  }, 0);

  const doctorRevenue = {};
  billing.forEach((item) => {
    const doctorName = item.doctor_name || "Unknown Doctor";

    if (!doctorRevenue[doctorName]) {
      doctorRevenue[doctorName] = 0;
    }

    doctorRevenue[doctorName] += Number(item.amount || 0);
  });

  const doctorData = Object.keys(doctorRevenue).map((doctor) => ({
    doctor,
    revenue: doctorRevenue[doctor]
  }));

  const dailyDataObj = {};
  billing.forEach((item) => {
    const date = new Date(item.created_at).toISOString().split("T")[0];

    if (!dailyDataObj[date]) {
      dailyDataObj[date] = 0;
    }

    dailyDataObj[date] += 1;
  });

  const dailyData = Object.keys(dailyDataObj).map((date) => ({
    date,
    count: dailyDataObj[date]
  }));

  const pieData = doctorData.map((item) => ({
    name: item.doctor,
    value: item.revenue
  }));

  const colors = ["#4facfe", "#00f2fe", "#43e97b", "#fbc2eb"];

  return (
    <div style={pageBg}>
      <div style={overlay}></div>

      <div style={card}>
        <h1 style={title}>Hospital Billing Dashboard</h1>

        {error ? <p style={errorText}>{error}</p> : null}

        <h2 style={total}>
          Total Revenue : Rs. {totalRevenue}
        </h2>

        <section style={chartSection}>
          <h3 style={chartTitle}>Doctor Revenue</h3>
          <BarChart width={750} height={300} data={doctorData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="doctor" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#4facfe" radius={[10, 10, 0, 0]} />
          </BarChart>
        </section>

        <section style={chartSection}>
          <h3 style={chartTitle}>Daily Billing Records</h3>
          <BarChart width={750} height={300} data={dailyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="count" fill="#43e97b" radius={[10, 10, 0, 0]} />
          </BarChart>
        </section>

        <section style={chartSection}>
          <h3 style={chartTitle}>Revenue Distribution</h3>
          <PieChart width={500} height={300}>
            <Pie
              data={pieData}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={110}
              label
            >
              {pieData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={colors[index % colors.length]}
                />
              ))}
            </Pie>
            <Legend />
          </PieChart>
        </section>

        <section>
          <h3 style={chartTitle}>Billing Records</h3>
          <table style={table}>
            <thead>
              <tr style={thead}>
                <th>Doctor</th>
                <th>Patient</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Description</th>
                <th>Created</th>
              </tr>
            </thead>

            <tbody>
              {billing.map((item) => (
                <tr key={item.id} style={row}>
                  <td>{item.doctor_name?.trim() || "Unknown Doctor"}</td>
                  <td>{item.patient_name?.trim() || "Unknown Patient"}</td>
                  <td style={{ fontWeight: "bold", color: "#0077b6" }}>
                    Rs. {item.amount}
                  </td>
                  <td>{item.status}</td>
                  <td>{item.description || "-"}</td>
                  <td>{new Date(item.created_at).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

const pageBg = {
  minHeight: "100vh",
  padding: "60px 20px",
  backgroundImage:
    "url('https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  position: "relative",
  animation: "fadeIn 1s ease-in-out"
};

const overlay = {
  position: "absolute",
  inset: 0,
  background: "rgba(255,255,255,0.9)",
  backdropFilter: "blur(8px)"
};

const card = {
  position: "relative",
  zIndex: 1,
  background: "rgba(255,255,255,0.85)",
  padding: "50px",
  borderRadius: "30px",
  boxShadow: "0 25px 50px rgba(0,0,0,0.1)",
  maxWidth: "1100px",
  margin: "auto",
  transition: "all 0.4s ease"
};

const title = {
  textAlign: "center",
  background: "linear-gradient(90deg,#0077b6,#00b4d8)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  marginBottom: "15px",
  fontSize: "42px",
  fontWeight: "bold"
};

const total = {
  textAlign: "center",
  marginBottom: "50px",
  fontSize: "26px",
  fontWeight: "bold",
  color: "#0096c7",
  animation: "pulse 2s infinite"
};

const errorText = {
  textAlign: "center",
  color: "#d62828",
  fontWeight: "bold",
  marginBottom: "20px"
};

const chartSection = {
  marginBottom: "60px",
  textAlign: "center",
  padding: "20px",
  borderRadius: "20px",
  background: "rgba(255,255,255,0.7)",
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
  transition: "transform 0.3s ease"
};

const chartTitle = {
  marginBottom: "25px",
  color: "#023e8a",
  fontSize: "20px"
};

const table = {
  width: "100%",
  marginTop: "30px",
  borderCollapse: "collapse",
  background: "rgba(255,255,255,0.8)",
  borderRadius: "15px",
  overflow: "hidden"
};

const thead = {
  background: "linear-gradient(45deg,#4facfe,#00f2fe)",
  color: "white"
};

const row = {
  textAlign: "center",
  borderBottom: "1px solid #ddd",
  transition: "0.3s"
};

const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}`, styleSheet.cssRules.length);

styleSheet.insertRule(`
@keyframes pulse {
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}`, styleSheet.cssRules.length);

export default Billing;
