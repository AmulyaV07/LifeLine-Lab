const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

// Send email
exports.sendEmail = async (options) => {
  const mailOptions = {
    from: `"Life Line Lab" <${process.env.SMTP_USER}>`,
    to: options.email,
    subject: options.subject,
    html: options.html
  };

  if (options.attachments) {
    mailOptions.attachments = options.attachments;
  }

  try {
    await transporter.sendMail(mailOptions);
    return { success: true };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error };
  }
};

// Email templates
exports.templates = {
  bookingConfirmation: (booking) => `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #0077b5 0%, #00a8cc 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .booking-info { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .tests-list { background: #e8f4f8; padding: 15px; border-radius: 8px; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
        h1 { margin: 0; }
        .amount { font-size: 24px; color: #0077b5; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🧬 Life Line Lab</h1>
          <p>Booking Confirmation</p>
        </div>
        <div class="content">
          <h2>Hello ${booking.patient.name}!</h2>
          <p>Your test booking has been confirmed. Here are the details:</p>
          
          <div class="booking-info">
            <p><strong>Booking ID:</strong> ${booking.bookingId}</p>
            <p><strong>Date:</strong> ${new Date(booking.appointmentDate).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
            <p><strong>Time:</strong> ${booking.appointmentTime}</p>
            <p><strong>Collection:</strong> ${booking.collectionType === 'home' ? 'Home Collection' : 'Visit Lab'}</p>
          </div>
          
          <div class="tests-list">
            <h3>Tests Booked:</h3>
            <ul>
              ${booking.tests.map(t => `<li>${t.name} - ₹${t.price}</li>`).join('')}
            </ul>
            <hr>
            <p class="amount">Total: ₹${booking.total}</p>
          </div>
          
          <p>Please arrive 10 minutes before your appointment time. Remember to carry a valid ID proof.</p>
          
          <div class="footer">
            <p>Thank you for choosing Life Line Lab!</p>
            <p>📞 +91 98765 43210 | 📧 info@lifelinelab.com</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `,

  reportReady: (booking, report) => `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #28a745 0%, #20c997 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .btn { display: inline-block; background: #0077b5; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
        h1 { margin: 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✅ Your Report is Ready!</h1>
        </div>
        <div class="content">
          <h2>Hello ${booking.patient.name}!</h2>
          <p>Great news! Your test report for booking <strong>${booking.bookingId}</strong> is now ready.</p>
          
          <p>You can download your report by logging into your account on our website or by clicking the button below:</p>
          
          <center>
            <a href="${process.env.FRONTEND_URL}/dashboard/reports" class="btn">View My Reports</a>
          </center>
          
          ${report.remarks ? `<p><strong>Remarks from Lab:</strong> ${report.remarks}</p>` : ''}
          
          <p>If you have any questions about your results, please don't hesitate to contact us or consult with your healthcare provider.</p>
          
          <div class="footer">
            <p>Thank you for choosing Life Line Lab!</p>
            <p>📞 +91 98765 43210 | 📧 info@lifelinelab.com</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `,

  welcome: (user) => `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #0077b5 0%, #00a8cc 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .btn { display: inline-block; background: #0077b5; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; margin: 20px 0; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
        h1 { margin: 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🧬 Welcome to Life Line Lab!</h1>
        </div>
        <div class="content">
          <h2>Hello ${user.name}!</h2>
          <p>Welcome to Life Line Lab! Your account has been successfully created.</p>
          
          <p>With your account, you can:</p>
          <ul>
            <li>Book lab tests online</li>
            <li>View your booking history</li>
            <li>Download your test reports</li>
            <li>Get notifications about your tests</li>
          </ul>
          
          <center>
            <a href="${process.env.FRONTEND_URL}/tests" class="btn">Book Your First Test</a>
          </center>
          
          <div class="footer">
            <p>Thank you for choosing Life Line Lab!</p>
            <p>📞 +91 98765 43210 | 📧 info@lifelinelab.com</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `,

  otpVerification: (user, otp) => `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #0077b5 0%, #00a8cc 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .otp-box { background: white; border: 2px dashed #0077b5; padding: 20px; text-align: center; margin: 20px 0; border-radius: 10px; }
        .otp-code { font-size: 36px; font-weight: bold; color: #0077b5; letter-spacing: 8px; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
        h1 { margin: 0; }
        .warning { background: #fff3cd; padding: 10px; border-radius: 5px; margin-top: 15px; font-size: 13px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔐 Login Verification</h1>
        </div>
        <div class="content">
          <h2>Hello ${user.name}!</h2>
          <p>Your OTP for logging into Life Line Lab is:</p>
          
          <div class="otp-box">
            <div class="otp-code">${otp}</div>
            <p style="margin: 10px 0 0; color: #666;">Valid for 10 minutes</p>
          </div>
          
          <p>Enter this code in the app to complete your login.</p>
          
          <div class="warning">
            ⚠️ If you didn't request this code, please ignore this email or contact support if you have concerns.
          </div>
          
          <div class="footer">
            <p>Thank you for choosing Life Line Lab!</p>
            <p>📞 +91 98765 43210 | 📧 info@lifelinelab.com</p>
          </div>
        </div>
      </div>
    </body>
    </html>
  `
};
