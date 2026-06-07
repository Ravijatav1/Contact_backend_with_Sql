const express = require("express");
const router = express.Router();
const { submitContact, getAllMessages } = require("../controllers/contactController");

// POST - Form submit karna
router.post("/", submitContact);

// GET - Saare messages dekhna (admin ke liye)
router.get("/", getAllMessages);

module.exports = router;
