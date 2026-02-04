import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiMapPin, FiEye, FiX } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './MyBookings.css';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await api.get('/bookings/my');
      setBookings(response.data);
    } catch (error) {
      toast.error('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      try {
        await api.put(`/bookings/${id}/cancel`);
        toast.success('Booking cancelled successfully');
        fetchBookings();
      } catch (error) {
        toast.error('Failed to cancel booking');
      }
    }
  };

  const filteredBookings = bookings.filter(booking => {
    if (filter === 'all') return true;
    return booking.status === filter;
  });

  const getStatusColor = (status) => {
    const colors = {
      pending: 'warning',
      confirmed: 'info',
      'sample-collected': 'info',
      processing: 'info',
      completed: 'success',
      cancelled: 'danger'
    };
    return colors[status] || 'secondary';
  };

  if (loading) {
    return (
      <div className="bookings-page">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bookings-page">
      <div className="page-header">
        <h1>My Bookings</h1>
        <Link to="/tests" className="btn btn-primary">Book New Test</Link>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {['all', 'pending', 'confirmed', 'processing', 'completed', 'cancelled'].map(status => (
          <button
            key={status}
            className={`filter-tab ${filter === status ? 'active' : ''}`}
            onClick={() => setFilter(status)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <div className="empty-state">
          <FiCalendar />
          <h3>No Bookings Found</h3>
          <p>{filter === 'all' ? 'You haven\'t made any bookings yet' : `No ${filter} bookings`}</p>
          <Link to="/tests" className="btn btn-primary">Browse Tests</Link>
        </div>
      ) : (
        <div className="bookings-list">
          {filteredBookings.map((booking, index) => (
            <motion.div
              key={booking._id}
              className="booking-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="booking-card-header">
                <div>
                  <span className="booking-id">{booking.bookingId}</span>
                  <span className={`status-badge ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>
                <span className="booking-amount">₹{booking.total}</span>
              </div>

              <div className="booking-tests">
                {booking.tests.map((test, i) => (
                  <span key={i} className="test-tag">{test.name}</span>
                ))}
              </div>

              <div className="booking-details">
                <div className="detail">
                  <FiCalendar />
                  <span>{new Date(booking.appointmentDate).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}</span>
                </div>
                <div className="detail">
                  <FiClock />
                  <span>{booking.appointmentTime}</span>
                </div>
                <div className="detail">
                  <FiMapPin />
                  <span>{booking.collectionType === 'home' ? 'Home Collection' : 'Lab Visit'}</span>
                </div>
              </div>

              <div className="booking-card-footer">
                <button 
                  className="btn btn-sm btn-secondary"
                  onClick={() => setSelectedBooking(booking)}
                >
                  <FiEye /> View Details
                </button>
                {(booking.status === 'pending' || booking.status === 'confirmed') && (
                  <button 
                    className="btn btn-sm btn-danger"
                    onClick={() => handleCancel(booking._id)}
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="modal-overlay" onClick={() => setSelectedBooking(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Booking Details</h2>
              <button className="close-btn" onClick={() => setSelectedBooking(null)}>
                <FiX />
              </button>
            </div>
            <div className="modal-body">
              <div className="detail-row">
                <span>Booking ID:</span>
                <strong>{selectedBooking.bookingId}</strong>
              </div>
              <div className="detail-row">
                <span>Status:</span>
                <span className={`status-badge ${getStatusColor(selectedBooking.status)}`}>
                  {selectedBooking.status}
                </span>
              </div>
              <div className="detail-row">
                <span>Patient Name:</span>
                <strong>{selectedBooking.patient.name}</strong>
              </div>
              <div className="detail-row">
                <span>Appointment:</span>
                <strong>
                  {new Date(selectedBooking.appointmentDate).toLocaleDateString()} at {selectedBooking.appointmentTime}
                </strong>
              </div>
              <div className="detail-row">
                <span>Collection Type:</span>
                <strong>{selectedBooking.collectionType === 'home' ? 'Home Collection' : 'Lab Visit'}</strong>
              </div>
              <div className="detail-row">
                <span>Address:</span>
                <strong>{selectedBooking.patient.address}</strong>
              </div>

              <h3>Tests Ordered</h3>
              <div className="tests-list">
                {selectedBooking.tests.map((test, i) => (
                  <div key={i} className="test-row">
                    <span>{test.name}</span>
                    <span>₹{test.price}</span>
                  </div>
                ))}
                <div className="test-row total">
                  <span>Total</span>
                  <span>₹{selectedBooking.total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
