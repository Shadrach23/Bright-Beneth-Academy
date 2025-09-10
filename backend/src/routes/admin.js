const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Contact = require('../models/Contact');
const Admission = require('../models/Admission');

// Middleware for admin authentication
function auth(req, res, next) {
  const token = req.headers['authorization'];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
    req.adminId = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Invalid token' });
  }
}

// Get all contact submissions
router.get('/contacts', auth, async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json(contacts);
});

// Get all admission submissions
router.get('/admissions', auth, async (req, res) => {
  const admissions = await Admission.find().sort({ createdAt: -1 });
  res.json(admissions);
});

module.exports = router;
