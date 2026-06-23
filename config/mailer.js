const nodemailer = require('nodemailer')

let transporter = null

if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })
}

async function sendEnquiryNotification(enquiry) {
  if (!transporter || !process.env.NOTIFICATION_EMAIL) {
    return
  }

  await transporter.sendMail({
    from: process.env.SMTP_FROM || process.env.SMTP_USER,
    to: process.env.NOTIFICATION_EMAIL,
    subject: `New enquiry from ${enquiry.name}`,
    html: `
      <h2>New I3CUBE enquiry</h2>
      <p><strong>Name:</strong> ${enquiry.name}</p>
      <p><strong>Email:</strong> ${enquiry.email}</p>
      <p><strong>Phone:</strong> ${enquiry.phone}</p>
      <p><strong>Service:</strong> ${enquiry.service}</p>
      <p><strong>Source:</strong> ${enquiry.source || 'website'}</p>
      <p><strong>Message:</strong> ${enquiry.message}</p>
    `,
  })
}

module.exports = {
  sendEnquiryNotification,
}
