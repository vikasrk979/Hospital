import React, { useMemo, useState } from "react";

function Appointment({ selectedDoctor }) {
  const currentPatient = useMemo(() => {
    return JSON.parse(localStorage.getItem("currentPatient")) || null;
  }, []);

  const [form, setForm] = useState({
    patient: "",
    date: "",
    time: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  if (!selectedDoctor) {
    return (
      <div style={pageBg}>
        <div style={selectBox}>
          <h1 style={selectTitle}>No Doctor Selected</h1>
          <p style={selectText}>
            Please select a doctor from Doctors page
            to book appointment.
          </p>
        </div>
      </div>
    );
  }

  const book = async (e) => {
    e.preventDefault();

    if (isSubmitting) {
      return;
    }

    if (form.date < today) {
      alert("Cannot book past dates");
      return;
    }

    if (!currentPatient?.id || !currentPatient?.name) {
      alert("Please sign in again before booking.");
      return;
    }

    const typedPatientName = form.patient.trim();

    if (!typedPatientName) {
      alert("Please enter patient name.");
      return;
    }

    const fee = 500;
    const appointmentId = Number(`${Date.now()}`.slice(-12));

    try {
      setIsSubmitting(true);

      const billingResponse = await fetch("/api/billing", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          patient_id: currentPatient.id,
          doctor_id: selectedDoctor.id,
          appointment_id: appointmentId,
          patient_name: typedPatientName,
          doctor_name: selectedDoctor.name,
          appointment_date: form.date,
          appointment_time: form.time,
          amount: fee,
          description: `Appointment on ${form.date} at ${form.time}`
        })
      });

      const billingData = await billingResponse.json();

      if (!billingResponse.ok) {
        alert(billingData.message || "Billing record was not saved");
        return;
      }

      const newAppointment = {
        doctorName: selectedDoctor.name,
        specialist: selectedDoctor.specialist,
        experience: selectedDoctor.experience,
        image: selectedDoctor.image,
        patient: typedPatientName,
        date: form.date,
        time: form.time,
        appointmentId,
        fee,
        billingId: billingData.billing_id,
        status: "Booked"
      };

      const oldAppointments =
        JSON.parse(localStorage.getItem("appointments")) || [];

      const alreadySaved = oldAppointments.some((appointment) =>
        appointment.patient === newAppointment.patient &&
        appointment.doctorName === newAppointment.doctorName &&
        appointment.date === newAppointment.date &&
        appointment.time === newAppointment.time
      );

      if (!alreadySaved) {
        oldAppointments.push(newAppointment);
      }

      localStorage.setItem(
        "appointments",
        JSON.stringify(oldAppointments)
      );

      alert("Appointment and billing saved successfully");
      setForm({
        patient: "",
        date: "",
        time: ""
      });
    } catch (error) {
      console.error(error);
      alert("Backend billing save failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={pageBg}>
      <div style={mainCard}>
        <div style={doctorSection}>
          <img
            src={selectedDoctor.image}
            style={doctorImg}
            alt={selectedDoctor.name}
          />

          <h2>{selectedDoctor.name}</h2>

          <p style={specialist}>
            {selectedDoctor.specialist}
          </p>

          <p style={experience}>
            {selectedDoctor.experience}
          </p>

          <div style={badge}>
            Available Today
          </div>
        </div>

        <div style={formSection}>
          <h2 style={title}>
            Book Appointment
          </h2>

          <form onSubmit={book}>
            <label style={label}>
              Patient Name
            </label>

            <input
              style={input}
              placeholder="Enter Patient Name"
              required
              value={form.patient}
              onChange={(e) =>
                setForm({ ...form, patient: e.target.value })
              }
            />

            <label style={label}>
              Select Date
            </label>

            <input
              style={input}
              type="date"
              min={today}
              required
              value={form.date}
              onChange={(e) =>
                setForm({ ...form, date: e.target.value })
              }
            />

            <label style={label}>
              Select Time
            </label>

            <input
              style={input}
              type="time"
              required
              value={form.time}
              onChange={(e) =>
                setForm({ ...form, time: e.target.value })
              }
            />

            <button
              style={{
                ...button,
                opacity: isSubmitting ? 0.7 : 1,
                cursor: isSubmitting ? "not-allowed" : "pointer"
              }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Confirm Appointment"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

const pageBg = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundImage:
    "url(https://img.freepik.com/free-photo/blur-hospital_1203-7972.jpg)",
  backgroundSize: "cover",
  backgroundPosition: "center"
};

const mainCard = {
  display: "flex",
  gap: "30px",
  background: "rgba(255,255,255,0.95)",
  padding: "30px",
  borderRadius: "20px",
  boxShadow: "0px 10px 25px gray",
  width: "800px",
  flexWrap: "wrap"
};

const doctorSection = {
  flex: "1",
  textAlign: "center",
  background: "#e3f2fd",
  padding: "20px",
  borderRadius: "15px"
};

const doctorImg = {
  width: "150px",
  height: "150px",
  borderRadius: "50%",
  objectFit: "cover",
  marginBottom: "10px"
};

const specialist = {
  color: "#0077b6",
  fontWeight: "bold"
};

const experience = {
  marginTop: "5px"
};

const badge = {
  marginTop: "15px",
  background: "#4caf50",
  color: "white",
  padding: "6px",
  borderRadius: "8px"
};

const formSection = {
  flex: "1"
};

const title = {
  color: "#0077b6",
  marginBottom: "10px"
};

const label = {
  fontWeight: "bold"
};

const input = {
  width: "95%",
  padding: "12px",
  margin: "8px 0 15px 0",
  borderRadius: "8px",
  border: "1px solid gray"
};

const button = {
  width: "100%",
  padding: "14px",
  background: "#0077b6",
  color: "white",
  border: "none",
  borderRadius: "10px",
  fontSize: "16px",
  cursor: "pointer",
  marginTop: "10px"
};

const selectBox = {
  background: "white",
  padding: "40px",
  borderRadius: "15px",
  textAlign: "center",
  boxShadow: "0px 5px 15px gray"
};

const selectTitle = {
  color: "#0077b6"
};

const selectText = {
  fontSize: "18px"
};

export default Appointment;
