const express = require("express");
const cors = require("cors");
const db = require("./db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
const JWT_SECRET = process.env.JWT_SECRET || "hospital_dev_secret_change_this";

app.use(cors());
app.use(express.json());

const dbPromise = db.promise();

async function hashPassword(plainTextPassword) {
  return bcrypt.hash(plainTextPassword, 10);
}

const createPatientsTable = `
  CREATE TABLE IF NOT EXISTS patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`;

const createDoctorsTable = `
  CREATE TABLE IF NOT EXISTS doctors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    specialist VARCHAR(100),
    experience VARCHAR(50),
    image VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`;

const createBillingTable = `
  CREATE TABLE IF NOT EXISTS billing (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT,
    doctor_id INT,
    appointment_id BIGINT,
    patient_name VARCHAR(100) NOT NULL,
    doctor_name VARCHAR(100),
    appointment_date DATE NULL,
    appointment_time TIME NULL,
    amount DECIMAL(10,2) NOT NULL,
    description VARCHAR(255),
    status ENUM('success', 'pending', 'paid', 'cancelled') DEFAULT 'success',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    paid_at TIMESTAMP NULL,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE SET NULL,
    FOREIGN KEY (doctor_id) REFERENCES doctors(id) ON DELETE SET NULL
  )
`;

const createAppointmentHistoryTable = `
  CREATE TABLE IF NOT EXISTS appointment_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_name VARCHAR(100) NOT NULL,
    doctor_name VARCHAR(100) NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status ENUM('Booked', 'Completed', 'Cancelled') DEFAULT 'Booked',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`;

const doctorsSeedData = [
  { name: "Dr. Rajesh Kumar", specialist: "Cardiologist", experience: "10 Years", image: "https://randomuser.me/api/portraits/men/11.jpg" },
  { name: "Dr. Anjali Sharma", specialist: "Dermatologist", experience: "8 Years", image: "https://randomuser.me/api/portraits/women/12.jpg" },
  { name: "Dr. Suresh Patel", specialist: "Neurologist", experience: "12 Years", image: "https://randomuser.me/api/portraits/men/13.jpg" },
  { name: "Dr. Priya Reddy", specialist: "Pediatrician", experience: "6 Years", image: "https://randomuser.me/api/portraits/women/14.jpg" },
  { name: "Dr. Mohan Singh", specialist: "Orthopedic", experience: "15 Years", image: "https://randomuser.me/api/portraits/men/15.jpg" },
  { name: "Dr. Kavita Joshi", specialist: "Gynecologist", experience: "9 Years", image: "https://randomuser.me/api/portraits/women/16.jpg" },
  { name: "Dr. Ramesh Naidu", specialist: "ENT Specialist", experience: "11 Years", image: "https://randomuser.me/api/portraits/men/17.jpg" },
  { name: "Dr. Sneha Kulkarni", specialist: "Dentist", experience: "7 Years", image: "https://randomuser.me/api/portraits/women/18.jpg" },
  { name: "Dr. Amit Verma", specialist: "General Physician", experience: "13 Years", image: "https://randomuser.me/api/portraits/men/19.jpg" },
  { name: "Dr. Meena Iyer", specialist: "Eye Specialist", experience: "10 Years", image: "https://randomuser.me/api/portraits/women/20.jpg" },
  { name: "Dr. Arjun Nair", specialist: "Cardiologist", experience: "14 Years", image: "https://randomuser.me/api/portraits/men/21.jpg" },
  { name: "Dr. Pooja Shah", specialist: "Dermatologist", experience: "6 Years", image: "https://randomuser.me/api/portraits/women/22.jpg" },
  { name: "Dr. Vikram Rao", specialist: "Neurologist", experience: "16 Years", image: "https://randomuser.me/api/portraits/men/23.jpg" },
  { name: "Dr. Neha Gupta", specialist: "Pediatrician", experience: "8 Years", image: "https://randomuser.me/api/portraits/women/24.jpg" },
  { name: "Dr. Sanjay Das", specialist: "Orthopedic", experience: "12 Years", image: "https://randomuser.me/api/portraits/men/25.jpg" },
  { name: "Dr. Rekha Menon", specialist: "Gynecologist", experience: "10 Years", image: "https://randomuser.me/api/portraits/women/26.jpg" },
  { name: "Dr. Kiran Shetty", specialist: "ENT Specialist", experience: "9 Years", image: "https://randomuser.me/api/portraits/men/27.jpg" },
  { name: "Dr. Swati Mishra", specialist: "Dentist", experience: "5 Years", image: "https://randomuser.me/api/portraits/women/28.jpg" },
  { name: "Dr. Ravi Chandra", specialist: "General Physician", experience: "11 Years", image: "https://randomuser.me/api/portraits/men/29.jpg" },
  { name: "Dr. Lakshmi Devi", specialist: "Eye Specialist", experience: "7 Years", image: "https://randomuser.me/api/portraits/women/30.jpg" },
  { name: "Dr. Manoj Yadav", specialist: "Cardiologist", experience: "18 Years", image: "https://randomuser.me/api/portraits/men/31.jpg" },
  { name: "Dr. Shilpa Rani", specialist: "Dermatologist", experience: "9 Years", image: "https://randomuser.me/api/portraits/women/32.jpg" },
  { name: "Dr. Deepak Mehta", specialist: "Neurologist", experience: "15 Years", image: "https://randomuser.me/api/portraits/men/33.jpg" },
  { name: "Dr. Asha Pillai", specialist: "Gynecologist", experience: "10 Years", image: "https://randomuser.me/api/portraits/women/34.jpg" },
  { name: "Dr. Rohit Kuldeep", specialist: "Orthopedic", experience: "12 Years", image: "https://randomuser.me/api/portraits/men/35.jpg" }
];

async function initializePatientsTable() {
  await dbPromise.query(createPatientsTable);

  const [columns] = await dbPromise.query("SHOW COLUMNS FROM patients");
  const hasCreatedAt = columns.some((column) => column.Field === "created_at");

  if (!hasCreatedAt) {
    await dbPromise.query(
      "ALTER TABLE patients ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP"
    );
  }

  // Repair legacy nullable/blank values before making columns NOT NULL.
  await dbPromise.query(
    "UPDATE patients SET name = 'Unknown Patient' WHERE name IS NULL OR TRIM(name) = ''"
  );

  // Hash the default password before storing
  const hashedDefaultPassword = await hashPassword("2009");
  await dbPromise.query(
    "UPDATE patients SET password = ? WHERE password IS NULL OR password = ''",
    [hashedDefaultPassword]
  );

  await dbPromise.query(
    "UPDATE patients SET email = CONCAT('unknown_', id, '@invalid.local') WHERE email IS NULL OR TRIM(email) = ''"
  );

  // If duplicate emails exist from older data, keep oldest as-is and rewrite others.
  await dbPromise.query(`
    UPDATE patients p
    JOIN (
      SELECT email, MIN(id) AS keep_id
      FROM patients
      GROUP BY email
      HAVING COUNT(*) > 1
    ) d ON p.email = d.email AND p.id <> d.keep_id
    SET p.email = CONCAT(SUBSTRING_INDEX(p.email, '@', 1), '_', p.id, '@', SUBSTRING_INDEX(p.email, '@', -1))
  `);

  await dbPromise.query(`
    ALTER TABLE patients
    MODIFY name VARCHAR(100) NOT NULL,
    MODIFY email VARCHAR(100) NOT NULL,
    MODIFY password VARCHAR(255) NOT NULL
  `);

  const [indexes] = await dbPromise.query(
    "SHOW INDEX FROM patients WHERE Column_name = 'email' AND Non_unique = 0"
  );

  if (indexes.length === 0) {
    await dbPromise.query(
      "ALTER TABLE patients ADD UNIQUE INDEX uniq_patients_email (email)"
    );
  }
}

async function initializeDoctorsTable() {
  await dbPromise.query(createDoctorsTable);

  await dbPromise.query(
    "UPDATE doctors SET name = 'Unknown Doctor' WHERE name IS NULL OR TRIM(name) = ''"
  );

  const hashedDefaultPassword = await hashPassword("2009");
  await dbPromise.query(
    "UPDATE doctors SET password = ? WHERE password IS NULL OR password = ''",
    [hashedDefaultPassword]
  );

  await dbPromise.query(
    "UPDATE doctors SET email = CONCAT('unknown_', id, '@invalid.local') WHERE email IS NULL OR TRIM(email) = ''"
  );

  await dbPromise.query(`
    ALTER TABLE doctors
    MODIFY name VARCHAR(100) NOT NULL,
    MODIFY email VARCHAR(100) NOT NULL,
    MODIFY password VARCHAR(255) NOT NULL
  `);

  const [docIndexes] = await dbPromise.query(
    "SHOW INDEX FROM doctors WHERE Column_name = 'email' AND Non_unique = 0"
  );

  if (docIndexes.length === 0) {
    await dbPromise.query(
      "ALTER TABLE doctors ADD UNIQUE INDEX uniq_doctors_email (email)"
    );
  }
}

async function initializeBillingTable() {
  await dbPromise.query(createBillingTable);

  const [columns] = await dbPromise.query("SHOW COLUMNS FROM billing");
  const columnNames = new Set(columns.map((column) => column.Field));

  if (!columnNames.has("patient_name")) {
    await dbPromise.query(
      "ALTER TABLE billing ADD COLUMN patient_name VARCHAR(100) NULL AFTER doctor_id"
    );
  }

  if (!columnNames.has("doctor_name")) {
    await dbPromise.query(
      "ALTER TABLE billing ADD COLUMN doctor_name VARCHAR(100) NULL AFTER patient_name"
    );
  }

  if (!columnNames.has("appointment_id")) {
    await dbPromise.query(
      "ALTER TABLE billing ADD COLUMN appointment_id BIGINT NULL AFTER doctor_id"
    );
  }

  if (!columnNames.has("appointment_date")) {
    await dbPromise.query(
      "ALTER TABLE billing ADD COLUMN appointment_date DATE NULL AFTER doctor_name"
    );
  }

  if (!columnNames.has("appointment_time")) {
    await dbPromise.query(
      "ALTER TABLE billing ADD COLUMN appointment_time TIME NULL AFTER appointment_date"
    );
  }

  if (!columnNames.has("status")) {
    await dbPromise.query(
      "ALTER TABLE billing ADD COLUMN status ENUM('success', 'pending', 'paid', 'cancelled') DEFAULT 'success' AFTER description"
    );
  }

  if (!columnNames.has("created_at")) {
    await dbPromise.query(
      "ALTER TABLE billing ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP AFTER status"
    );
  }

  if (!columnNames.has("paid_at")) {
    await dbPromise.query(
      "ALTER TABLE billing ADD COLUMN paid_at TIMESTAMP NULL AFTER created_at"
    );
  }

  await dbPromise.query(`
    UPDATE billing b
    LEFT JOIN patients p ON b.patient_id = p.id
    SET b.patient_name = COALESCE(NULLIF(TRIM(b.patient_name), ''), p.name, 'Unknown Patient')
  `);

  await dbPromise.query(`
    UPDATE billing b
    LEFT JOIN doctors d ON b.doctor_id = d.id
    SET b.doctor_name = COALESCE(NULLIF(TRIM(b.doctor_name), ''), d.name, 'Unknown Doctor')
  `);

  await dbPromise.query(`
    ALTER TABLE billing
    MODIFY patient_id INT NULL,
    MODIFY doctor_id INT NULL,
    MODIFY appointment_id BIGINT NULL,
    MODIFY patient_name VARCHAR(100) NOT NULL DEFAULT 'Unknown Patient',
    MODIFY doctor_name VARCHAR(100) NULL DEFAULT 'Unknown Doctor',
    MODIFY appointment_date DATE NULL,
    MODIFY appointment_time TIME NULL,
    MODIFY status ENUM('success', 'pending', 'paid', 'cancelled') DEFAULT 'success'
  `);

  const [duplicateIndexes] = await dbPromise.query(
    "SHOW INDEX FROM billing WHERE Key_name = 'uniq_billing_appointment_slot'"
  );

  if (duplicateIndexes.length === 0) {
    await dbPromise.query(`
      ALTER TABLE billing
      ADD UNIQUE INDEX uniq_billing_appointment_slot
      (patient_id, doctor_id, appointment_date, appointment_time)
    `);
  }

}

async function initializeAppointmentHistoryTable() {
  await dbPromise.query(createAppointmentHistoryTable);

  await dbPromise.query(`
    DELETE ah1
    FROM appointment_history ah1
    INNER JOIN appointment_history ah2
      ON ah1.patient_name = ah2.patient_name
      AND ah1.doctor_name = ah2.doctor_name
      AND ah1.appointment_date = ah2.appointment_date
      AND ah1.appointment_time = ah2.appointment_time
      AND ah1.id > ah2.id
  `);

  const [historyIndexes] = await dbPromise.query(
    "SHOW INDEX FROM appointment_history WHERE Key_name = 'uniq_appointment_history_slot'"
  );

  if (historyIndexes.length === 0) {
    await dbPromise.query(`
      ALTER TABLE appointment_history
      ADD UNIQUE INDEX uniq_appointment_history_slot
      (patient_name, doctor_name, appointment_date, appointment_time)
    `);
  }
}

app.get("/", (req, res) => {
  res.send("Hospital Backend Running");
});

app.get("/api/health/db", (req, res) => {
  db.query("SELECT 1 AS ok", (err) => {
    if (err) {
      console.log("Health check error:", err);
      return res.status(500).json({
        connected: false,
        message: err.message
      });
    }

    return res.json({
      connected: true,
      message: "Database connected"
    });
  });
});

app.post("/api/patient/signup", (req, res) => {
  const { name, email, password } = req.body;
  const trimmedName = name?.trim();
  const trimmedEmail = email?.trim().toLowerCase();

  if (!trimmedName || !trimmedEmail || !password) {
    return res
      .status(400)
      .json({ message: "Name, email and password are required" });
  }

  const checkUser = "SELECT id FROM patients WHERE email = ?";

  db.query(checkUser, [trimmedEmail], (err, result) => {
    if (err) {
      console.log("Database error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length > 0) {
      return res.status(409).json({ message: "Email already registered" });
    }

    bcrypt.hash(password, 10, (hashErr, hashedPassword) => {
      if (hashErr) {
        console.log("Password hash error:", hashErr);
        return res.status(500).json({ message: "Failed to secure password" });
      }

      const insertUser =
        "INSERT INTO patients (name, email, password) VALUES (?, ?, ?)";

      db.query(insertUser, [trimmedName, trimmedEmail, hashedPassword], (insertErr, insertResult) => {
        if (insertErr) {
          console.log("Insert error:", insertErr);
          return res.status(500).json({ message: insertErr.message });
        }

        if (!insertResult.affectedRows) {
          return res.status(500).json({ message: "Patient was not stored" });
        }

        const token = jwt.sign(
          {
            id: insertResult.insertId,
            email: trimmedEmail,
            role: "patient"
          },
          JWT_SECRET,
          { expiresIn: "1d" }
        );

        return res.status(201).json({
          message: "Registration successful",
          token,
          user: {
            id: insertResult.insertId,
            name: trimmedName,
            email: trimmedEmail
          }
        });
      });
    });
  });
});

app.get("/api/patient/all", (req, res) => {
  const getPatients =
    "SELECT id, name, email, created_at FROM patients ORDER BY id DESC";

  db.query(getPatients, (err, result) => {
    if (err) {
      console.log("Fetch patients error:", err);
      return res.status(500).json({ message: err.message });
    }

    return res.json({
      count: result.length,
      patients: result
    });
  });
});

app.post("/api/patient/signin", (req, res) => {
  const { email, password } = req.body;
  const trimmedEmail = email?.trim().toLowerCase();

  if (!trimmedEmail || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required" });
  }

  const findUser =
    "SELECT id, name, email, password FROM patients WHERE email = ?";

  db.query(findUser, [trimmedEmail], (err, result) => {
    if (err) {
      console.log("Signin error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const user = result[0];

    bcrypt.compare(password, user.password, (compareErr, isMatch) => {
      if (compareErr) {
        console.log("Password compare error:", compareErr);
        return res.status(500).json({ message: "Signin failed" });
      }

      if (!isMatch) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
          role: "patient"
        },
        JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.json({
        message: "Signin successful",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email
        }
      });
    });
  });
});

app.post("/api/admin/update-password", (req, res) => {
  const { email, newPassword } = req.body;

  if (!email || !newPassword) {
    return res.status(400).json({ message: "Email and new password are required" });
  }

  const trimmedEmail = email.trim().toLowerCase();

  bcrypt.hash(newPassword, 10, (hashErr, hashedPassword) => {
    if (hashErr) {
      console.log("Password hash error:", hashErr);
      return res.status(500).json({ message: "Failed to secure password" });
    }

    const updatePassword = "UPDATE patients SET password = ? WHERE email = ?";

    db.query(updatePassword, [hashedPassword, trimmedEmail], (updateErr, updateResult) => {
      if (updateErr) {
        console.log("Update password error:", updateErr);
        return res.status(500).json({ message: "Failed to update password" });
      }

      if (updateResult.affectedRows === 0) {
        return res.status(404).json({ message: "Patient not found" });
      }

      return res.json({ message: "Password updated successfully" });
    });
  });
});

app.post("/api/doctor/signup", (req, res) => {
  const { name, email, password, specialist, experience, image } = req.body;
  const trimmedName = name?.trim();
  const trimmedEmail = email?.trim().toLowerCase();

  if (!trimmedName || !trimmedEmail || !password) {
    return res.status(400).json({ message: "Name, email and password are required" });
  }

  const checkDoctor = "SELECT id FROM doctors WHERE email = ?";
  db.query(checkDoctor, [trimmedEmail], (err, result) => {
    if (err) {
      console.log("Database error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length > 0) {
      return res.status(409).json({ message: "Email already registered" });
    }

    bcrypt.hash(password, 10, (hashErr, hashedPassword) => {
      if (hashErr) {
        console.log("Password hash error:", hashErr);
        return res.status(500).json({ message: "Failed to secure password" });
      }

      const insertDoctor = "INSERT INTO doctors (name, email, password, specialist, experience, image) VALUES (?, ?, ?, ?, ?, ?)";

      db.query(
        insertDoctor,
        [trimmedName, trimmedEmail, hashedPassword, specialist || null, experience || null, image || null],
        (insertErr, insertResult) => {
          if (insertErr) {
            console.log("Insert error:", insertErr);
            return res.status(500).json({ message: insertErr.message });
          }

          if (!insertResult.affectedRows) {
            return res.status(500).json({ message: "Doctor was not stored" });
          }

          const token = jwt.sign(
            {
              id: insertResult.insertId,
              email: trimmedEmail,
              role: "doctor"
            },
            JWT_SECRET,
            { expiresIn: "1d" }
          );

          return res.status(201).json({
            message: "Registration successful",
            token,
            user: {
              id: insertResult.insertId,
              name: trimmedName,
              email: trimmedEmail,
              specialist,
              experience,
              image
            }
          });
        }
      );
    });
  });
});

app.post("/api/doctor/signin", (req, res) => {
  const { email, password } = req.body;
  const trimmedEmail = email?.trim().toLowerCase();

  if (!trimmedEmail || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  const findDoctor = "SELECT id, name, email, password, specialist, experience, image FROM doctors WHERE email = ?";

  db.query(findDoctor, [trimmedEmail], (err, result) => {
    if (err) {
      console.log("Signin error:", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length === 0) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const doctor = result[0];

    bcrypt.compare(password, doctor.password, (compareErr, isMatch) => {
      if (compareErr) {
        console.log("Password compare error:", compareErr);
        return res.status(500).json({ message: "Signin failed" });
      }

      if (!isMatch) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      const token = jwt.sign(
        {
          id: doctor.id,
          email: doctor.email,
          role: "doctor"
        },
        JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.json({
        message: "Signin successful",
        token,
        user: {
          id: doctor.id,
          name: doctor.name,
          email: doctor.email,
          specialist: doctor.specialist,
          experience: doctor.experience,
          image: doctor.image
        }
      });
    });
  });
});

app.get("/api/doctor/seed", async (req, res) => {
  try {
    const queries = doctorsSeedData.map(async (doc) => {
      const emailBase = doc.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
      const email = `${emailBase}@hospital.com`;
      const hashedPassword = await hashPassword("2009");

      return dbPromise.query(
        "INSERT IGNORE INTO doctors (name, email, password, specialist, experience, image) VALUES (?, ?, ?, ?, ?, ?)",
        [doc.name, email, hashedPassword, doc.specialist, doc.experience, doc.image]
      );
    });

    await Promise.all(queries);
    return res.json({ message: "Doctors seeded successfully" });
  } catch (error) {
    console.log("Doctor seed error:", error);
    return res.status(500).json({ message: "Doctor seeding failed" });
  }
});

app.get("/api/doctor/all", (req, res) => {
  const getDoctors = "SELECT id, name, email, specialist, experience, image, created_at FROM doctors ORDER BY id DESC";

  db.query(getDoctors, (err, result) => {
    if (err) {
      console.log("Fetch doctors error:", err);
      return res.status(500).json({ message: err.message });
    }

    return res.json({
      count: result.length,
      doctors: result
    });
  });
});

// Billing endpoints
app.post("/api/billing", async (req, res) => {
  const {
    patient_id,
    doctor_id,
    appointment_id,
    patient_name,
    doctor_name,
    appointment_date,
    appointment_time,
    amount,
    description
  } = req.body;

  const finalPatientName = (patient_name || "").trim();
  const finalDoctorName = (doctor_name || "").trim();

  if (!finalPatientName || !finalDoctorName || !amount) {
    return res.status(400).json({ message: "Patient name, doctor name and amount are required" });
  }

  if (!appointment_date || !appointment_time) {
    return res.status(400).json({ message: "Appointment date and time are required" });
  }

  const sql = `
    INSERT INTO billing
    (patient_id, doctor_id, appointment_id, patient_name, doctor_name, appointment_date, appointment_time, amount, description, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const historySql = `
    INSERT INTO appointment_history
    (patient_name, doctor_name, appointment_date, appointment_time, status)
    SELECT ?, ?, ?, ?, ?
    FROM DUAL
    WHERE NOT EXISTS (
      SELECT 1
      FROM appointment_history
      WHERE patient_name = ?
        AND doctor_name = ?
        AND appointment_date = ?
        AND appointment_time = ?
    )
  `;

  let connection;

  try {
    connection = await dbPromise.getConnection();
    await connection.beginTransaction();

    const [result] = await connection.query(sql, [
      patient_id || null,
      doctor_id || null,
      appointment_id || null,
      finalPatientName,
      finalDoctorName,
      appointment_date,
      appointment_time,
      amount,
      description || null,
      "success"
    ]);

    await connection.query(historySql, [
      finalPatientName,
      finalDoctorName,
      appointment_date,
      appointment_time,
      "Booked",
      finalPatientName,
      finalDoctorName,
      appointment_date,
      appointment_time
    ]);

    await connection.commit();

    return res.status(201).json({
      message: "Billing stored successfully",
      billing_id: result.insertId
    });
  } catch (error) {
    if (connection) {
      await connection.rollback();
    }

    if (error?.code === "ER_DUP_ENTRY") {
      return res.status(409).json({
        message: "This appointment is already booked for the selected date and time"
      });
    }

    console.log("Insert billing error:", error);
    return res.status(500).json({ message: error.message });
  } finally {
    if (connection) {
      connection.release();
    }
  }
});

app.get("/api/billing", (req, res) => {
  const { patient_id, status } = req.query;
  let query = `
    SELECT
      b.id,
      b.patient_id,
      b.doctor_id,
      b.appointment_id,
      COALESCE(p.name, NULLIF(TRIM(b.patient_name), ''), 'Unknown Patient') AS patient_name,
      COALESCE(d.name, NULLIF(TRIM(b.doctor_name), ''), 'Unknown Doctor') AS doctor_name,
      b.amount,
      b.description,
      b.status,
      b.created_at,
      b.paid_at
    FROM billing b
    LEFT JOIN patients p ON b.patient_id = p.id
    LEFT JOIN doctors d ON b.doctor_id = d.id
  `;
  let params = [];

  if (patient_id) {
    query += " WHERE b.patient_id = ?";
    params.push(patient_id);
  }

  if (status) {
    query += patient_id ? " AND" : " WHERE";
    query += " b.status = ?";
    params.push(status);
  }

  query += " ORDER BY b.created_at DESC";

  db.query(query, params, (err, result) => {
    if (err) {
      console.log("Fetch billing error:", err);
      return res.status(500).json({ message: err.message });
    }

    return res.json({
      count: result.length,
      billing: result
    });
  });
});

app.put("/api/billing/:id", (req, res) => {
  const { id } = req.params;
  const { status, paid_at } = req.body;

  if (!status) {
    return res.status(400).json({ message: "Status is required" });
  }

  let updateQuery = "UPDATE billing SET status = ?";
  let params = [status];

  if (status === 'paid' && paid_at) {
    updateQuery += ", paid_at = ?";
    params.push(paid_at);
  } else if (status === 'paid') {
    updateQuery += ", paid_at = NOW()";
  }

  updateQuery += " WHERE id = ?";
  params.push(id);

  db.query(updateQuery, params, (err, result) => {
    if (err) {
      console.log("Update billing error:", err);
      return res.status(500).json({ message: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Billing record not found" });
    }

    return res.json({ message: "Billing record updated successfully" });
  });
});

app.delete("/api/billing/:id", (req, res) => {
  const { id } = req.params;

  const deleteBilling = "DELETE FROM billing WHERE id = ?";

  db.query(deleteBilling, [id], (err, result) => {
    if (err) {
      console.log("Delete billing error:", err);
      return res.status(500).json({ message: err.message });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Billing record not found" });
    }

    return res.json({ message: "Billing record deleted successfully" });
  });
});

Promise.all([
  initializePatientsTable(),
  initializeDoctorsTable(),
  initializeBillingTable(),
  initializeAppointmentHistoryTable()
])
  .then(() => {
    console.log("Patients, doctors, billing, and appointment history tables are ready");
    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => {
    console.log("Table initialization error:", err);
    process.exit(1);
  });
