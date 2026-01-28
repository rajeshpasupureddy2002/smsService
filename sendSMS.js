const smsService = require("./smsService");

const recipientNumber = "+916261217249";
const messageBody = "Hello from Twilio via our generic Node.js module!";

smsService.sendSMS(recipientNumber, messageBody)
  .then(message => console.log("Standalone script: Message sent successfully!"))
  .catch(err => console.error("Standalone script: Failed to send SMS:", err));
