const express = require('express');
const User = require('../models/User');
const Booking = require('../models/Booking');
const Report = require('../models/Report');
const Test = require('../models/Test');
const Contact = require('../models/Contact');
const Notification = require('../models/Notification');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// Apply admin middleware to all routes
router.use(protect, adminOnly);

// @route   GET /api/admin/stats
// @desc    Get dashboard statistics
// @access  Private/Admin
router.get('/stats', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      totalBookings,
      pendingBookings,
      completedToday,
      totalPatients,
      totalRevenue,
      todayRevenue,
      newMessages
    ] = await Promise.all([
      Booking.countDocuments(),
      Booking.countDocuments({ status: { $in: ['pending', 'confirmed', 'processing'] } }),
      Booking.countDocuments({ status: 'completed', updatedAt: { $gte: today } }),
      User.countDocuments({ role: 'user' }),
      Booking.aggregate([{ $group: { _id: null, total: { $sum: '$total' } } }]),
      Booking.aggregate([
        { $match: { createdAt: { $gte: today } } },
        { $group: { _id: null, total: { $sum: '$total' } } }
      ]),
      Contact.countDocuments({ status: 'new' })
    ]);

    res.json({
      success: true,
      stats: {
        totalBookings,
        pendingBookings,
        completedToday,
        totalPatients,
        totalRevenue: totalRevenue[0]?.total || 0,
        todayRevenue: todayRevenue[0]?.total || 0,
        newMessages
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/admin/bookings
// @desc    Get all bookings
// @access  Private/Admin
router.get('/bookings', async (req, res) => {
  try {
    const { status, date, search, page = 1, limit = 20 } = req.query;
    
    let query = {};
    
    if (status && status !== 'all') {
      query.status = status;
    }
    
    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      query.appointmentDate = { $gte: startDate, $lt: endDate };
    }

    if (search) {
      query.$or = [
        { bookingId: { $regex: search, $options: 'i' } },
        { 'patient.name': { $regex: search, $options: 'i' } },
        { 'patient.email': { $regex: search, $options: 'i' } },
        { 'patient.phone': { $regex: search, $options: 'i' } }
      ];
    }

    const bookings = await Booking.find(query)
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Booking.countDocuments(query);

    res.json({
      success: true,
      count: bookings.length,
      total,
      pages: Math.ceil(total / limit),
      bookings
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   PUT /api/admin/bookings/:id/status
// @desc    Update booking status
// @access  Private/Admin
router.put('/bookings/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Notify user
    await Notification.create({
      user: booking.user,
      title: 'Booking Status Updated',
      message: `Your booking ${booking.bookingId} status has been updated to: ${status.toUpperCase()}`,
      type: status === 'completed' ? 'success' : 'info'
    });

    res.json({
      success: true,
      booking
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/admin/patients
// @desc    Get all patients
// @access  Private/Admin
router.get('/patients', async (req, res) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    
    let query = { role: 'user' };
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } }
      ];
    }

    const patients = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    // Get booking count for each patient
    const patientsWithBookings = await Promise.all(
      patients.map(async (patient) => {
        const bookingCount = await Booking.countDocuments({ user: patient._id });
        return {
          ...patient.toObject(),
          bookingCount
        };
      })
    );

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      count: patients.length,
      total,
      pages: Math.ceil(total / limit),
      patients: patientsWithBookings
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/admin/reports
// @desc    Get all reports
// @access  Private/Admin
router.get('/reports', async (req, res) => {
  try {
    const reports = await Report.find()
      .populate('booking', 'bookingId patient')
      .populate('user', 'name email')
      .populate('uploadedBy', 'name')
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

// @route   DELETE /api/admin/reports/:id
// @desc    Delete report
// @access  Private/Admin
router.delete('/reports/:id', async (req, res) => {
  try {
    const report = await Report.findByIdAndDelete(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: 'Report not found'
      });
    }

    res.json({
      success: true,
      message: 'Report deleted successfully'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   GET /api/admin/pending-reports
// @desc    Get bookings pending report upload
// @access  Private/Admin
router.get('/pending-reports', async (req, res) => {
  try {
    const bookings = await Booking.find({
      status: { $in: ['sample-collected', 'processing'] },
      reportUploaded: false
    })
      .populate('user', 'name email')
      .sort({ appointmentDate: 1 });

    res.json({
      success: true,
      count: bookings.length,
      bookings
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
