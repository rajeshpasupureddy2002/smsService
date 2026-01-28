require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const twilio = require("twilio");

const app = express();
const PORT = 3000;

// Twilio setup
const smsService = require("./smsService");

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static("public"));

// Dummy login credentials (for demo)
const USER = {
  email: "test@example.com",
  password: "123456",
  phone: "+916261217249" // VERIFIED NUMBER
};

// Login API
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (email !== USER.email || password !== USER.password) {
    return res.send("❌ Invalid credentials");
  }

  // ✅ LOGIN SUCCESS → SEND SMS
  try {
    await smsService.sendSMS(USER.phone, "✅ Login successful! Welcome to our app.");
    res.redirect("/success.html");
  } catch (error) {
    res.send("Login success, but SMS failed: " + error.message);
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
