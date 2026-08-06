const nodemailer = require('nodemailer');

let transporter = null;
function getTransporter() {
  if (transporter) return transporter;
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  return transporter;
}

async function sendDonationReceipt(donation) {
  try {
    const t = getTransporter();
    await t.sendMail({
      from: process.env.EMAIL_FROM,
      to: donation.donorEmail,
      subject: 'Jazak Allah Khair - Your Donation Receipt | Rizq Foundation',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <h2 style="color:#0f766e;">Thank you, ${donation.donorName}!</h2>
          <p>Your generous donation has been recorded.</p>
          <table style="width:100%; border-collapse: collapse;">
            <tr><td style="padding:6px 0;"><strong>Reference:</strong></td><td>${donation.transactionRefNo}</td></tr>
            <tr><td style="padding:6px 0;"><strong>Amount:</strong></td><td>${donation.amount} ${donation.currency}</td></tr>
            <tr><td style="padding:6px 0;"><strong>Method:</strong></td><td>${donation.paymentMethod}</td></tr>
            <tr><td style="padding:6px 0;"><strong>Status:</strong></td><td>${donation.status}</td></tr>
          </table>
          <p style="margin-top:20px;">May Allah accept your sadqa and multiply your rewards. Ameen.</p>
          <p>- Team Rizq Foundation</p>
        </div>
      `,
    });
  } catch (err) {
    console.error('Email send failed:', err.message);
  }
}

async function sendContactNotification(msg) {
  try {
    const t = getTransporter();
    await t.sendMail({
      from: process.env.EMAIL_FROM,
      to: process.env.SMTP_USER,
      subject: `New Contact Message: ${msg.subject}`,
      html: `<p><strong>From:</strong> ${msg.name} (${msg.email})</p><p>${msg.message}</p>`,
    });
  } catch (err) {
    console.error('Email send failed:', err.message);
  }
}

module.exports = { sendDonationReceipt, sendContactNotification };
