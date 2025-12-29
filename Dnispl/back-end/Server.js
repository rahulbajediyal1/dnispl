require('dotenv').config();   // 👈 YEH SABSE PEHLA LINE HOGA

console.log('SMTP_PASS length:', process.env.SMTP_PASS ? process.env.SMTP_PASS.length : 'NOT SET');
console.log('SMTP_PASS masked:', process.env.SMTP_PASS ? '*'.repeat(process.env.SMTP_PASS.length) : 'NOT SET');

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const nodemailer = require('nodemailer');
const Job = require('./Models/Job.js');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 🔍 Debug: check env load (password ko mat log karna)
console.log('SMTP_HOST:', process.env.SMTP_HOST);
console.log('SMTP_USER:', process.env.SMTP_USER);

// ------------------- MONGODB CONNECTION -------------------
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/dnispl_careers';

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB Connected Successfully'))
  .catch((err) => console.error('MongoDB Connection Error:', err));


// ------------------- JOBS API -------------------
app.get('/api/jobs', async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.status(200).json(jobs);
  } catch (err) {
    // 🛑 YEH LINE ZAROORI HAI: Terminal (VS Code) mein check karein
    console.log("--- MONGODB FETCH ERROR ---");
    console.error(err); 
    
    res.status(500).json({ 
      message: 'Error retrieving jobs', 
      error: err.message // 👈 Ab browser mein text dikhega
    });
  }
});



app.post('/api/jobs', async (req, res) => {
  const newJob = new Job(req.body);
  try {
    const savedJob = await newJob.save();
    res.status(201).json(savedJob);
  } catch (err) {
    res.status(400).json({ message: 'Error creating job listing', error: err.message });
  }
});


// ------------------- CONTACT FORM EMAIL ROUTE -------------------
app.post('/send-mail', async (req, res) => {
  const { name, email, subject, message } = req.body;

  console.log("📩 /send-mail hit with body:", req.body);

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      message: 'All fields (name, email, subject, message) are required.',
    });
  }

  try {
    
    const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,   // smtp.office365.com
  port: 587,
  secure: false,                 // STARTTLS
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: {
    rejectUnauthorized: true,    // prod ke liye sahi
  },
  logger: true,
  debug: true,
});

    // Optional: pehle verify kar lo
    console.log("✅ Verifying SMTP connection...");
    await transporter.verify();
    console.log("✅ SMTP connection verified. Sending mail...");

    await transporter.sendMail({
      from: `"DNISPL Website" <${process.env.SMTP_USER}>`,
      to: 'info@dnispl.com, account@dnispl.com',
      subject: `New Contact Form: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong><br>${message}</p>
      `,
    });

    console.log("✅ Email sent successfully.");
    return res.json({ message: 'Message sent successfully!' });
  } catch (err) {
    console.error('❌ Email Error (full):', err);
    return res.status(500).json({
      message: 'Failed to send message. Please try again later.',
      debug: err.message,      
    });
  }
});



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});


const Blog = require('./Models/Blog'); // Import the new model

// ------------------- BLOGS API -------------------

// Get all blogs
app.get('/api/blogs', async (req, res) => {
    try {
        const blogs = await Blog.find().sort({ createdAt: -1 });
        res.status(200).json(blogs);
    } catch (err) {
        res.status(500).json({ message: 'Error fetching blogs', error: err.message });
    }
});

// Post a new blog (Use this for your Admin/Dashboard)
app.post('/api/blogs', async (req, res) => {
    try {
        const newBlog = new Blog(req.body);
        const savedBlog = await newBlog.save();
        res.status(201).json(savedBlog);
    } catch (err) {
        res.status(400).json({ message: 'Error saving blog', error: err.message });
    }
});