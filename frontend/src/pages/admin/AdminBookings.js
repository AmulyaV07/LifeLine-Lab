import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiMapPin, FiEye, FiX, FiCheck } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './AdminBookings.css';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [selectedBooking, setSelectedBooking] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, [filter]);

  const fetchBookings = async () => {
    try {
      const params = filter !== 'all' ? `?status=${filter}` : '';
      const response = await api.get(`/admin/bookings${params}`);
      setBookings(response.data.bookings || response.data);
    } catch (error) {
      toast.error('Failed to fetch bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.put(`/admin/bookings/${id}/status`, { status: newStatus });
      toast.success('Status updated successfully');
      fetchBookings();
      setSelectedBooking(null);
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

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
      <div className="admin-bookings">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-bookings">
      <div className="page-header">
        <h1>Manage Bookings</h1>
        <span className="total-count">{bookings.length} bookings</span>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        {['all', 'pending', 'confirmed', 'sample-collected', 'processing', 'completed', 'cancelled'].map(status => (
          <button
            key={status}
            className={`filter-tab ${filter === status ? 'active' : ''}`}
            onClick={() => setFilter(status)}
          >
            {status === 'sample-collected' ? 'Sample Collected' : status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Bookings Table */}
      <div className="table-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Booking ID</th>
                <th>Patient</th>
                <th>Tests</th>
                <th>Date & Time</th>
                <th>Collection</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <motion.tr
                  key={booking._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <td><strong>{booking.bookingId}</strong></td>
                  <td>
                    <div className="patient-info">
                      <span className="name">{booking.patient?.name}</span>
                      <span className="phone">{booking.patient?.phone}</span>
                    </div>
                  </td>
                  <td>
                    <div className="tests-cell">
                      {booking.tests.slice(0, 2).map((t, i) => (
                        <span key={i} className="test-tag">{t.name}</span>
                      ))}
                      {booking.tests.length > 2 && (
                        <span className="more-tests">+{booking.tests.length - 2} more</span>
                      )}
                    </div>
                  </td>
                  <td>
                    <div className="date-cell">
                      <span>{new Date(booking.appointmentDate).toLocaleDateString()}</span>
                      <span className="time">{booking.appointmentTime}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`collection-type ${booking.collectionType}`}>
                      {booking.collectionType === 'home' ? '🏠 Home' : '🏥 Lab'}
                    </span>
                  </td>
                  <td><strong>₹{booking.total}</strong></td>
                  <td>
                    <span className={`status-badge ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => setSelectedBooking(booking)}
                    >
                      <FiEye /> View
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="modal-overlay" onClick={() => setSelectedBooking(null)}>
          <div className="modal-content large" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Booking Details - {selectedBooking.bookingId}</h2>
              <button className="close-btn" onClick={() => setSelectedBooking(null)}>
                <FiX />
              </button>
            </div>
            <div className="modal-body">
              <div className="detail-section">
                <h3>Patient Information</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Name</label>
                    <span>{selectedBooking.patient?.name}</span>
                  </div>
                  <div className="detail-item">
                    <label>Age/Gender</label>
                    <span>{selectedBooking.patient?.age} / {selectedBooking.patient?.gender}</span>
                  </div>
                  <div className="detail-item">
                    <label>Phone</label>
                    <span>{selectedBooking.patient?.phone}</span>
                  </div>
                  <div className="detail-item">
                    <label>Email</label>
                    <span>{selectedBooking.patient?.email}</span>
                  </div>
                  <div className="detail-item full">
                    <label>Address</label>
                    <span>{selectedBooking.patient?.address}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
                <h3>Appointment Details</h3>
                <div className="detail-grid">
                  <div className="detail-item">
                    <label>Date</label>
                    <span>{new Date(selectedBooking.appointmentDate).toLocaleDateString()}</span>
                  </div>
                  <div className="detail-item">
                    <label>Time</label>
                    <span>{selectedBooking.appointmentTime}</span>
                  </div>
                  <div className="detail-item">
                    <label>Collection Type</label>
                    <span>{selectedBooking.collectionType === 'home' ? 'Home Collection' : 'Lab Visit'}</span>
                  </div>
                  <div className="detail-item">
                    <label>Payment Method</label>
                    <span>{selectedBooking.paymentMethod}</span>
                  </div>
                </div>
              </div>

              <div className="detail-section">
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

              <div className="detail-section">
                <h3>Update Status</h3>
                <div className="status-buttons">
                  {['pending', 'confirmed', 'sample-collected', 'processing', 'completed', 'cancelled'].map(status => (
                    <button
                      key={status}
                      className={`status-btn ${selectedBooking.status === status ? 'active' : ''} ${getStatusColor(status)}`}
                      onClick={() => handleStatusChange(selectedBooking._id, status)}
                      disabled={selectedBooking.status === status}
                    >
                      {status === 'sample-collected' ? 'Sample Collected' : status.charAt(0).toUpperCase() + status.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminBookings;
