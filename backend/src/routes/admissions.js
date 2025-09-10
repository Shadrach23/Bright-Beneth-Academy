const express = require('express');
const router = express.Router();
const Admission = require('../models/Admission');
const sendMail = require('../controllers/sendMail');

router.post('/', async (req, res) => {
  const { name, email, phone, message } = req.body;
  const admission = new Admission({ name, email, phone, message });
  await admission.save();
  await sendMail('New Admission Submission', `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`);
  res.json({ message: 'Admission form submitted successfully' });
});

module.exports = router;
