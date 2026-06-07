const db = require("../config/db");

// Create contacts table if not exists
const createTable = () => {
  const sql = `
    CREATE TABLE IF NOT EXISTS contacts (
      id        INT AUTO_INCREMENT PRIMARY KEY,
      name      VARCHAR(100)  NOT NULL,
      email     VARCHAR(150)  NOT NULL,
      subject   VARCHAR(200)  NOT NULL,
      message   TEXT          NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;
  db.query(sql, (err) => {
    if (err) console.error("Table creation error:", err.message);
    else console.log("Contacts table ready");
  });
};

createTable();

// Save a new contact message
const saveContact = (data, callback) => {
  const sql = "INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)";
  const values = [data.name, data.email, data.subject, data.message];
  db.query(sql, values, callback);
};

// Get all contact messages
const getAllContacts = (callback) => {
  const sql = "SELECT * FROM contacts ORDER BY created_at DESC";
  db.query(sql, callback);
};

module.exports = { saveContact, getAllContacts };
