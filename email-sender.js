const nodemailer = require('nodemailer');

// Create a transporter object using your email service
// For example, using Gmail
let transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'aifytech24@gmail.com',       
    pass: 'YOUR_APP_PASSWORD'           
  }
});

// Define email options
let mailOptions = {
  from: 'aifytech24@gmail.com',
  to: 'aifytech24@gmail.com',          
  subject: 'Hello from Node.js!',
  text: 'This is a test email sent using Nodemailer'
};

// Send the email
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log('Error:', error);
  }
  console.log('Email sent: ' + info.response);
});