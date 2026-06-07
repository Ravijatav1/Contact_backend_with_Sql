const Contact = require("../models/contactModel");

// POST /api/contact - Submit contact form
const submitContact = (req, res) => {
  const { name, email, subject, message } = req.body;

  // Basic validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: "Saare fields bharna zaroori hain (name, email, subject, message)",
    });
  }

  // Email format check
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Valid email address daalein",
    });
  }

  // Save to database
  Contact.saveContact({ name, email, subject, message }, (err, result) => {
    if (err) {
      console.error("DB Error:", err.message);
      return res.status(500).json({
        success: false,
        message: "Server error, baad mein try karein",
      });
    }

    res.status(201).json({
      success: true,
      message: "Aapka message bhej diya gaya! Hum jald hi sampark karenge.",
      contactId: result.insertId,
    });
  });
};

// GET /api/contact - Get all messages (admin use)
const getAllMessages = (req, res) => {
  Contact.getAllContacts((err, results) => {
    if (err) {
      console.error("DB Error:", err.message);
      return res.status(500).json({
        success: false,
        message: "Data fetch karne mein error aaya",
      });
    }

    res.status(200).json({
      success: true,
      total: results.length,
      data: results,
    });
  });
};

module.exports = { submitContact, getAllMessages };
