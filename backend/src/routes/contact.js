const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const sendMail = require('../controllers/sendMail');

router.post('/', async (req, res) => {
  const { name, email, phone, message } = req.body;
  const contact = new Contact({ name, email, phone, message });
  await contact.save();
  await sendMail('New Contact Submission', `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`);
  res.json({ message: 'Contact form submitted successfully' });
});

module.exports = router;
