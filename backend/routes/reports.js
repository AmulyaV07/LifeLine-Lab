const express = require('express');
const multer = require('multer');
const path = require('path');
const Report = require('../models/Report');
const Booking = require('../models/Booking');
const Notification = require('../models/Notification');
const { protect, adminOnly } = require('../middleware/auth');
const { sendEmail, templates } = require('../utils/email');

const router = express.Router();

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/reports');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'report-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: (req, file, cb) => {
    const allowedTypes = /pdf|jpg|jpeg|png/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (extname && mimetype) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, JPG, and PNG files are allowed'));
    }
  }
});

// @route   GET /api/reports
// @desc    Get user reports
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const reports = await Report.find({ user: req.user.id })
      .populate('booking', 'bookingId patient tests appointmentDate')
      .sort({ createdAt: -1 });
    
    res.json({
      success: true,
      count: reports.length,
      reports
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/reports/:id
// @desc    Get single report
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const report = await Report.findOne({
      _id: req.params.id,
      user: req.user.id
    }).populate('booking', 'bookingId patient tests appointmentDate');
    
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    res.json({
      success: true,
      report
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/reports/:id/download
// @desc    Download report
// @access  Private
router.get('/:id/download', protect, async (req, res) => {
  try {
    const report = await Report.findOne({
      _id: req.params.id,
      user: req.user.id
    });
    
    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    // Increment download count
    report.downloadCount += 1;
    await report.save();

    res.download(report.filePath, report.fileName);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/reports/generate
// @desc    Generate PDF report with test results (Admin)
// @access  Private/Admin
router.post('/generate', protect, adminOnly, async (req, res) => {
  try {
    const PDFDocument = require('pdfkit');
    const fs = require('fs');
    
    const { bookingId, patient, tests, remarks } = req.body;

    // Create uploads directory if not exists
    const uploadsDir = path.join(__dirname, '../uploads/reports');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    // Generate unique filename
    const timestamp = Date.now();
    const fileName = `report-${patient.name.replace(/\s+/g, '-')}-${timestamp}.pdf`;
    const filePath = path.join(uploadsDir, fileName);

    // Create PDF document
    const doc = new PDFDocument({ margin: 50, size: 'A4' });
    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // Header
    doc.fillColor('#0077b5')
       .fontSize(24)
       .text('Life Line Lab', { align: 'center' })
       .fontSize(10)
       .fillColor('#666')
       .text('Advanced Diagnostic Center', { align: 'center' })
       .text('Phone: 8685075755 | Email: lifeline0795@gmail.com', { align: 'center' })
       .moveDown(0.5);

    // Horizontal line
    doc.strokeColor('#0077b5')
       .lineWidth(2)
       .moveTo(50, doc.y)
       .lineTo(545, doc.y)
       .stroke()
       .moveDown(1);

    // Report Title
    doc.fillColor('#1a1a2e')
       .fontSize(16)
       .text('LABORATORY TEST REPORT', { align: 'center' })
       .moveDown(1);

    // Patient Information Box
    const patientBoxTop = doc.y;
    doc.rect(50, patientBoxTop, 495, 100)
       .fillAndStroke('#f5f7fa', '#e0e0e0');

    doc.fillColor('#1a1a2e')
       .fontSize(12)
       .text('Patient Name:', 70, patientBoxTop + 15)
       .font('Helvetica-Bold')
       .text(patient.name, 170, patientBoxTop + 15)
       .font('Helvetica');

    doc.text('Age / Gender:', 70, patientBoxTop + 35)
       .font('Helvetica-Bold')
       .text(`${patient.age} years / ${patient.gender}`, 170, patientBoxTop + 35)
       .font('Helvetica');

    doc.text('Phone:', 70, patientBoxTop + 55)
       .font('Helvetica-Bold')
       .text(patient.phone, 170, patientBoxTop + 55)
       .font('Helvetica');

    doc.text('Email:', 70, patientBoxTop + 75)
       .font('Helvetica-Bold')
       .text(patient.email, 170, patientBoxTop + 75)
       .font('Helvetica');

    // Right column
    doc.text('Sample Date:', 320, patientBoxTop + 15)
       .font('Helvetica-Bold')
       .text(new Date(patient.sampleCollectedOn).toLocaleDateString('en-IN'), 420, patientBoxTop + 15)
       .font('Helvetica');

    doc.text('Report Date:', 320, patientBoxTop + 35)
       .font('Helvetica-Bold')
       .text(new Date(patient.reportDate).toLocaleDateString('en-IN'), 420, patientBoxTop + 35)
       .font('Helvetica');

    if (patient.referredBy) {
      doc.text('Referred By:', 320, patientBoxTop + 55)
         .font('Helvetica-Bold')
         .text(patient.referredBy, 420, patientBoxTop + 55)
         .font('Helvetica');
    }

    doc.y = patientBoxTop + 115;

    // Test Results
    tests.forEach((test, testIndex) => {
      if (doc.y > 680) {
        doc.addPage();
      }

      // Category Header
      doc.fillColor('#0077b5')
         .fontSize(14)
         .font('Helvetica-Bold')
         .text(test.categoryName.toUpperCase() + ' TEST', 50, doc.y)
         .font('Helvetica')
         .moveDown(0.5);

      // Table Header
      const tableTop = doc.y;
      doc.rect(50, tableTop, 495, 25)
         .fill('#0077b5');

      doc.fillColor('white')
         .fontSize(10)
         .font('Helvetica-Bold')
         .text('Parameter', 60, tableTop + 8)
         .text('Result', 230, tableTop + 8)
         .text('Unit', 330, tableTop + 8)
         .text('Normal Range', 410, tableTop + 8)
         .font('Helvetica');

      let rowY = tableTop + 25;

      // Table Rows
      test.parameters.forEach((param, index) => {
        if (rowY > 720) {
          doc.addPage();
          rowY = 50;
        }

        const bgColor = index % 2 === 0 ? '#ffffff' : '#f5f7fa';
        doc.rect(50, rowY, 495, 22)
           .fill(bgColor);

        doc.fillColor(param.isAbnormal ? '#dc3545' : '#1a1a2e')
           .fontSize(9)
           .text(param.name, 60, rowY + 6, { width: 160 });

        doc.font(param.isAbnormal ? 'Helvetica-Bold' : 'Helvetica')
           .text(param.value || '-', 230, rowY + 6)
           .font('Helvetica');

        doc.text(param.unit, 330, rowY + 6);
        doc.text(param.normalRange, 410, rowY + 6, { width: 130 });

        rowY += 22;
      });

      doc.y = rowY + 15;
    });

    // Remarks
    if (remarks) {
      if (doc.y > 650) {
        doc.addPage();
      }
      doc.fillColor('#1a1a2e')
         .fontSize(12)
         .font('Helvetica-Bold')
         .text('Remarks:', 50, doc.y)
         .font('Helvetica')
         .fontSize(10)
         .text(remarks, 50, doc.y + 5, { width: 495 })
         .moveDown(1);
    }

    // Footer
    doc.fontSize(8)
       .fillColor('#666')
       .text('This report is electronically generated and does not require a signature.', 50, 750, { align: 'center' })
       .text('For any queries, please contact Life Line Lab at 8685075755', { align: 'center' });

    doc.end();

    await new Promise((resolve, reject) => {
      stream.on('finish', resolve);
      stream.on('error', reject);
    });

    // Save report to database
    let report;
    if (bookingId) {
      const booking = await Booking.findById(bookingId);
      if (booking) {
        report = await Report.create({
          booking: bookingId,
          user: booking.user,
          fileName,
          filePath,
          fileType: 'application/pdf',
          remarks,
          uploadedBy: req.user.id
        });

        booking.status = 'completed';
        booking.reportUploaded = true;
        await booking.save();

        // Create notification
        await Notification.create({
          user: booking.user,
          title: 'Report Ready',
          message: `Your test report is now available`,
          type: 'success',
          link: `/dashboard/reports`
        });
      }
    }

    res.json({
      success: true,
      message: 'Report generated successfully',
      reportUrl: `/api/reports/view/${fileName}`,
      reportId: report?._id
    });
  } catch (error) {
    console.error('Report generation error:', error);
    res.status(500).json({ success: false, message: 'Failed to generate report' });
  }
});

// @route   GET /api/reports/view/:filename
// @desc    View generated PDF report
// @access  Public (for printing)
router.get('/view/:filename', (req, res) => {
  const filePath = path.join(__dirname, '../uploads/reports', req.params.filename);
  
  if (!require('fs').existsSync(filePath)) {
    return res.status(404).json({ success: false, message: 'Report not found' });
  }

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `inline; filename="${req.params.filename}"`);
  require('fs').createReadStream(filePath).pipe(res);
});

// @route   POST /api/reports/send-email
// @desc    Send report via email
// @access  Private/Admin
router.post('/send-email', protect, adminOnly, async (req, res) => {
  try {
    const { reportUrl, patientEmail, patientName, bookingId } = req.body;
    const fs = require('fs');

    // Extract filename from URL
    const fileName = reportUrl.split('/').pop();
    const filePath = path.join(__dirname, '../uploads/reports', fileName);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ success: false, message: 'Report file not found' });
    }

    // Send email with attachment
    await sendEmail({
      email: patientEmail,
      subject: `Your Lab Report - Life Line Lab`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <style>
            body { font-family: 'Segoe UI', Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #0077b5 0%, #00a8cc 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
            .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
            .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
            h1 { margin: 0; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🧬 Life Line Lab</h1>
              <p>Your Lab Report</p>
            </div>
            <div class="content">
              <h2>Hello ${patientName}!</h2>
              <p>Your lab test report is ready. Please find the report attached to this email.</p>
              <p>If you have any questions about your results, please don't hesitate to contact us or consult with your healthcare provider.</p>
              <div class="footer">
                <p>Thank you for choosing Life Line Lab!</p>
                <p>📞 8685075755 | 📧 lifeline0795@gmail.com</p>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,
      attachments: [{
        filename: fileName,
        path: filePath
      }]
    });

    // Update report email status if exists
    if (bookingId) {
      const report = await Report.findOne({ booking: bookingId });
      if (report) {
        report.emailSent = true;
        report.emailSentAt = new Date();
        await report.save();
      }
    }

    res.json({ success: true, message: 'Email sent successfully' });
  } catch (error) {
    console.error('Email send error:', error);
    res.status(500).json({ success: false, message: 'Failed to send email' });
  }
});

// @route   POST /api/reports/upload
// @desc    Upload report (Admin)
// @access  Private/Admin
router.post('/upload', protect, adminOnly, upload.single('report'), async (req, res) => {
  try {
    const { bookingId, remarks, sendEmailNotification } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a file'
      });
    }

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Create report
    const report = await Report.create({
      booking: bookingId,
      user: booking.user,
      fileName: req.file.originalname,
      filePath: req.file.path,
      fileType: req.file.mimetype,
      fileSize: req.file.size,
      remarks,
      uploadedBy: req.user.id
    });

    // Update booking status
    booking.status = 'completed';
    booking.reportUploaded = true;
    await booking.save();

    // Send email notification
    if (sendEmailNotification === 'true' || sendEmailNotification === true) {
      await sendEmail({
        email: booking.patient.email,
        subject: `Your Test Report is Ready - ${booking.bookingId}`,
        html: templates.reportReady(booking, report)
      });

      report.emailSent = true;
      report.emailSentAt = new Date();
      await report.save();
    }

    // Create notification for user
    await Notification.create({
      user: booking.user,
      title: 'Report Ready',
      message: `Your test report for booking ${booking.bookingId} is now available`,
      type: 'success',
      link: `/dashboard/reports`
    });

    res.status(201).json({
      success: true,
      report
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/reports/send-lab-report
// @desc    Send lab report via email (for offline patients)
// @access  Private/Admin
router.post('/send-lab-report', protect, adminOnly, async (req, res) => {
  try {
    const { patient, tests } = req.body;

    if (!patient.email) {
      return res.status(400).json({ success: false, message: 'Patient email is required' });
    }

    // Generate HTML email with report
    let testResultsHtml = '';
    tests.forEach(test => {
      testResultsHtml += `
        <h3 style="background: #0077b5; color: white; padding: 10px; margin: 20px 0 0;">${test.name}</h3>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr style="background: #e8f4f8;">
            <th style="padding: 8px; text-align: left; border: 1px solid #ddd;">Parameter</th>
            <th style="padding: 8px; text-align: left; border: 1px solid #ddd;">Result</th>
            <th style="padding: 8px; text-align: left; border: 1px solid #ddd;">Unit</th>
            <th style="padding: 8px; text-align: left; border: 1px solid #ddd;">Normal Range</th>
          </tr>
      `;
      test.parameters.forEach((param, idx) => {
        const bgColor = idx % 2 === 0 ? '#fff' : '#f9f9f9';
        testResultsHtml += `
          <tr style="background: ${bgColor};">
            <td style="padding: 8px; border: 1px solid #ddd;">${param.name}</td>
            <td style="padding: 8px; border: 1px solid #ddd;"><strong>${param.value || '-'}</strong></td>
            <td style="padding: 8px; border: 1px solid #ddd;">${param.unit}</td>
            <td style="padding: 8px; border: 1px solid #ddd;">${param.range}</td>
          </tr>
        `;
      });
      testResultsHtml += '</table>';
    });

    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        </style>
      </head>
      <body style="margin: 0; padding: 0;">
        <div style="max-width: 700px; margin: 0 auto; padding: 20px;">
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #0077b5 0%, #00a8cc 100%); color: white; padding: 25px; text-align: center; border-radius: 10px 10px 0 0;">
            <h1 style="margin: 0; font-size: 28px;">लैबोरेट्री</h1>
            <h2 style="margin: 5px 0; font-size: 20px;">Life Line Clinical Lab</h2>
            <p style="margin: 5px 0; font-size: 12px;">शनी धाम मन्दिर के सामने, निगदू</p>
            <p style="margin: 5px 0; font-size: 14px;">📞 8685075755 | 📧 lifeline0795@gmail.com</p>
          </div>

          <!-- Content -->
          <div style="background: #f9f9f9; padding: 25px; border-radius: 0 0 10px 10px;">
            <!-- Patient Info -->
            <div style="background: white; padding: 15px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #0077b5;">
              <h3 style="margin: 0 0 10px; color: #0077b5;">Patient Details</h3>
              <p style="margin: 5px 0;"><strong>Name:</strong> ${patient.name}</p>
              <p style="margin: 5px 0;"><strong>Age/Gender:</strong> ${patient.age} / ${patient.gender === 'male' ? 'Male' : patient.gender === 'female' ? 'Female' : 'Other'}</p>
              <p style="margin: 5px 0;"><strong>Report Date:</strong> ${new Date(patient.reportDate).toLocaleDateString('en-IN')}</p>
              ${patient.referredBy ? `<p style="margin: 5px 0;"><strong>Referred By:</strong> ${patient.referredBy}</p>` : ''}
            </div>

            <!-- Test Results -->
            <h2 style="color: #1a1a2e; border-bottom: 2px solid #0077b5; padding-bottom: 10px;">Test Results</h2>
            ${testResultsHtml}

            <!-- Footer -->
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; font-size: 12px; color: #666;">
              <p>This is a computer generated report.</p>
              <p>For any queries, please contact us at 8685075755</p>
              <p style="margin-top: 15px;"><strong>Thank you for choosing Life Line Clinical Lab!</strong></p>
            </div>
          </div>
        </div>
      </body>
      </html>
    `;

    await sendEmail({
      email: patient.email,
      subject: `Your Lab Report - Life Line Clinical Lab`,
      html: emailHtml
    });

    res.json({ success: true, message: 'Report sent successfully' });
  } catch (error) {
    console.error('Send lab report error:', error);
    res.status(500).json({ success: false, message: 'Failed to send report' });
  }
});

module.exports = router;
