import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUsers, FiCalendar, FiFileText, FiDollarSign, FiTrendingUp, FiClock, FiMessageSquare } from 'react-icons/fi';
import api from '../../services/api';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalPatients: 0,
    totalBookings: 0,
    pendingBookings: 0,
    todayBookings: 0,
    totalReports: 0,
    totalRevenue: 0,
    unreadMessages: 0
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, bookingsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/bookings?limit=5')
      ]);
      setStats(statsRes.data);
      setRecentBookings(bookingsRes.data.bookings || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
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
      <div className="admin-dashboard">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="admin-stats-grid">
        {[
          { label: 'Total Patients', value: stats.totalPatients, icon: <FiUsers />, color: 'primary', link: '/admin/patients' },
          { label: 'Total Bookings', value: stats.totalBookings, icon: <FiCalendar />, color: 'success', link: '/admin/bookings' },
          { label: 'Pending', value: stats.pendingBookings, icon: <FiClock />, color: 'warning', link: '/admin/bookings?status=pending' },
          { label: 'Today\'s Bookings', value: stats.todayBookings, icon: <FiTrendingUp />, color: 'info', link: '/admin/bookings' },
          { label: 'Reports Uploaded', value: stats.totalReports, icon: <FiFileText />, color: 'purple', link: '/admin/reports' },
          { label: 'Total Revenue', value: `₹${stats.totalRevenue?.toLocaleString() || 0}`, icon: <FiDollarSign />, color: 'success' },
        ].map((stat, index) => (
          <motion.div
            key={index}
            className={`admin-stat-card ${stat.color}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
            {stat.link && <Link to={stat.link} className="stat-link">View</Link>}
          </motion.div>
        ))}
      </div>

      <div className="admin-grid">
        {/* Recent Bookings */}
        <div className="admin-card">
          <div className="card-header">
            <h2><FiCalendar /> Recent Bookings</h2>
            <Link to="/admin/bookings" className="view-all">View All</Link>
          </div>
          <div className="card-content">
            <div className="table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Booking ID</th>
                    <th>Patient</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((booking) => (
                    <tr key={booking._id}>
                      <td><strong>{booking.bookingId}</strong></td>
                      <td>{booking.patient?.name}</td>
                      <td>{new Date(booking.appointmentDate).toLocaleDateString()}</td>
                      <td>
                        <span className={`status-badge ${getStatusColor(booking.status)}`}>
                          {booking.status}
                        </span>
                      </td>
                      <td>₹{booking.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="admin-card">
          <div className="card-header">
            <h2>Quick Actions</h2>
          </div>
          <div className="card-content">
            <div className="quick-actions-grid">
              <Link to="/admin/bookings" className="quick-action">
                <span>📋</span>
                <span>View Bookings</span>
              </Link>
              <Link to="/admin/upload-report" className="quick-action">
                <span>📤</span>
                <span>Upload Report</span>
              </Link>
              <Link to="/admin/lab-report" className="quick-action">
                <span>🧪</span>
                <span>Lab Report</span>
              </Link>
              <Link to="/admin/patients" className="quick-action">
                <span>👥</span>
                <span>Manage Patients</span>
              </Link>
              <Link to="/admin/messages" className="quick-action">
                <span>💬</span>
                <span>Messages</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
