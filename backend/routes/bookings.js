const express = require('express');
const Booking = require('../models/Booking');
const Notification = require('../models/Notification');
const { protect, adminOnly } = require('../middleware/auth');
const { sendEmail, templates } = require('../utils/email');

const router = express.Router();

// @route   GET /api/bookings
// @desc    Get user bookings
// @access  Private
router.get('/', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('tests.test', 'name')
      .sort({ createdAt: -1 });
    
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

// @route   GET /api/bookings/:id
// @desc    Get single booking
// @access  Private
router.get('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user.id
    }).populate('tests.test', 'name price sampleType fastingRequired reportTime');
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      booking
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   POST /api/bookings
// @desc    Create booking
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const {
      patient,
      tests,
      appointmentDate,
      appointmentTime,
      collectionType,
      paymentMethod,
      subtotal,
      discount,
      total,
      notes
    } = req.body;

    const booking = await Booking.create({
      user: req.user.id,
      patient,
      tests,
      appointmentDate,
      appointmentTime,
      collectionType,
      paymentMethod,
      subtotal,
      discount,
      total,
      notes
    });

    // Send confirmation email
    await sendEmail({
      email: patient.email,
      subject: `Booking Confirmed - ${booking.bookingId}`,
      html: templates.bookingConfirmation(booking)
    });

    // Create notification
    await Notification.create({
      user: req.user.id,
      title: 'Booking Confirmed',
      message: `Your booking ${booking.bookingId} has been confirmed for ${new Date(appointmentDate).toLocaleDateString()}`,
      type: 'success',
      link: `/dashboard/bookings/${booking._id}`
    });

    res.status(201).json({
      success: true,
      booking
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @route   PUT /api/bookings/:id/cancel
// @desc    Cancel booking
// @access  Private
router.put('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    if (booking.status === 'completed' || booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Cannot cancel this booking'
      });
    }

    booking.status = 'cancelled';
    await booking.save();

    // Create notification
    await Notification.create({
      user: req.user.id,
      title: 'Booking Cancelled',
      message: `Your booking ${booking.bookingId} has been cancelled`,
      type: 'warning'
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

module.exports = router;
