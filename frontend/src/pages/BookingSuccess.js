import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck, FiCalendar, FiClock, FiMapPin, FiDownload } from 'react-icons/fi';
import api from '../services/api';
import './BookingSuccess.css';

const BookingSuccess = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const response = await api.get(`/bookings/${id}`);
        setBooking(response.data);
      } catch (error) {
        console.error('Error fetching booking:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [id]);

  if (loading) {
    return (
      <div className="booking-success-page">
        <div className="container">
          <div className="loading-container">
            <div className="spinner"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="booking-success-page">
        <div className="container">
          <div className="not-found">
            <h2>Booking Not Found</h2>
            <Link to="/" className="btn btn-primary">Go Home</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-success-page">
      <div className="container">
        <motion.div 
          className="success-card"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="success-icon">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
            >
              <FiCheck />
            </motion.div>
          </div>
          
          <h1>Booking Confirmed!</h1>
          <p>Thank you for choosing Life Line Lab. Your booking has been confirmed.</p>
          
          <div className="booking-id">
            <span>Booking ID</span>
            <strong>{booking.bookingId}</strong>
          </div>

          <div className="booking-details">
            <div className="detail-item">
              <FiCalendar />
              <div>
                <span>Appointment Date</span>
                <strong>{new Date(booking.appointmentDate).toLocaleDateString('en-IN', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}</strong>
              </div>
            </div>
            <div className="detail-item">
              <FiClock />
              <div>
                <span>Time Slot</span>
                <strong>{booking.appointmentTime}</strong>
              </div>
            </div>
            <div className="detail-item">
              <FiMapPin />
              <div>
                <span>Collection Type</span>
                <strong>{booking.collectionType === 'home' ? 'Home Collection' : 'Lab Visit'}</strong>
              </div>
            </div>
          </div>

          <div className="tests-ordered">
            <h3>Tests Ordered</h3>
            <ul>
              {booking.tests.map((test, index) => (
                <li key={index}>
                  <span>{test.name}</span>
                  <span>₹{test.price}</span>
                </li>
              ))}
            </ul>
            <div className="total-row">
              <span>Total Amount</span>
              <strong>₹{booking.total}</strong>
            </div>
          </div>

          <div className="next-steps">
            <h3>What's Next?</h3>
            <ol>
              <li>A confirmation email has been sent to {booking.patient.email}</li>
              <li>Our phlebotomist will arrive at your location on the scheduled date</li>
              <li>Please ensure the patient observes any fasting requirements</li>
              <li>Your reports will be available within 24-48 hours</li>
            </ol>
          </div>

          <div className="action-buttons">
            <Link to="/dashboard/bookings" className="btn btn-primary">
              View My Bookings
            </Link>
            <Link to="/" className="btn btn-secondary">
              Go to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default BookingSuccess;
