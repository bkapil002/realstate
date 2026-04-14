const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// 📩 Transporter (Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// 🚀 API Route
app.post("/send-email", async (req, res) => {
  try {
    const { fullName, email, phone, message, selectedProperty } = req.body;

    // 📧 Email to Admin
    const adminMail = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "📢 New Property Enquiry",
      html: `
        <h2>New Enquiry Received</h2>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Property:</strong> ${selectedProperty}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    };

    // 📧 Thank You Email to User
    const userMail = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "✅ Thank You for Your Enquiry",
      html: `
        <h2>Thank You, ${fullName} 🙏</h2>
        <p>We have received your enquiry.</p>
        <p>Our team will contact you soon.</p>
        <br/>
        <p><strong>Selected Property:</strong> ${selectedProperty}</p>
        <p>Stay connected with us.</p>
      `,
    };

    // Send both emails
    await transporter.sendMail(adminMail);
    await transporter.sendMail(userMail);

    res.status(200).json({ message: "Emails sent successfully" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Email sending failed" });
  }
});

// Start Server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});