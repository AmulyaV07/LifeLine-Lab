import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiCalendar, FiFileText, FiClock, FiBell, FiArrowRight, FiActivity } from 'react-icons/fi';
import api from '../../services/api';
import './Dashboard.css';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const [stats, setStats] = useState({
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    totalReports: 0
  });
  const [recentBookings, setRecentBookings] = useState([]);
  const [recentReports, setRecentReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [bookingsRes, reportsRes] = await Promise.all([
          api.get('/bookings/my'),
          api.get('/reports/my')
        ]);

        const bookings = bookingsRes.data;
        const reports = reportsRes.data;

        setStats({
          totalBookings: bookings.length,
          pendingBookings: bookings.filter(b => b.status === 'pending' || b.status === 'confirmed').length,
          completedBookings: bookings.filter(b => b.status === 'completed').length,
          totalReports: reports.length
        });

        setRecentBookings(bookings.slice(0, 3));
        setRecentReports(reports.slice(0, 3));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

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
      <div className="dashboard-page">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h1>Welcome, {user?.name?.split(' ')[0]}! 👋</h1>
          <p>Here's an overview of your health journey</p>
        </div>
        <Link to="/tests" className="btn btn-primary">
          Book New Test <FiArrowRight />
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        {[
          { label: 'Total Bookings', value: stats.totalBookings, icon: <FiCalendar />, color: 'primary' },
          { label: 'Pending', value: stats.pendingBookings, icon: <FiClock />, color: 'warning' },
          { label: 'Completed', value: stats.completedBookings, icon: <FiActivity />, color: 'success' },
          { label: 'Reports Available', value: stats.totalReports, icon: <FiFileText />, color: 'info' },
        ].map((stat, index) => (
          <motion.div
            key={index}
            className={`stat-card ${stat.color}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="stat-icon">{stat.icon}</div>
            <div className="stat-content">
              <h3>{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Recent Bookings */}
        <div className="dashboard-card">
          <div className="card-header">
            <h2><FiCalendar /> Recent Bookings</h2>
            <Link to="/dashboard/bookings" className="view-all">View All</Link>
          </div>
          <div className="card-content">
            {recentBookings.length === 0 ? (
              <div className="empty-state">
                <p>No bookings yet</p>
                <Link to="/tests" className="btn btn-sm btn-primary">Book a Test</Link>
              </div>
            ) : (
              <div className="booking-list">
                {recentBookings.map((booking) => (
                  <div key={booking._id} className="booking-item">
                    <div className="booking-info">
                      <h4>{booking.bookingId}</h4>
                      <p>{booking.tests.map(t => t.name).join(', ')}</p>
                      <span className="booking-date">
                        {new Date(booking.appointmentDate).toLocaleDateString()}
                      </span>
                    </div>
                    <span className={`status-badge ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="dashboard-card">
          <div className="card-header">
            <h2><FiFileText /> Recent Reports</h2>
            <Link to="/dashboard/reports" className="view-all">View All</Link>
          </div>
          <div className="card-content">
            {recentReports.length === 0 ? (
              <div className="empty-state">
                <p>No reports available yet</p>
              </div>
            ) : (
              <div className="report-list">
                {recentReports.map((report) => (
                  <div key={report._id} className="report-item">
                    <div className="report-icon">
                      <FiFileText />
                    </div>
                    <div className="report-info">
                      <h4>{report.testName}</h4>
                      <span>{new Date(report.createdAt).toLocaleDateString()}</span>
                    </div>
                    <a href={`/api/reports/download/${report._id}`} className="btn btn-sm btn-secondary">
                      Download
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          <Link to="/tests" className="action-card">
            <span className="action-icon">🧪</span>
            <span>Book Test</span>
          </Link>
          <Link to="/dashboard/bookings" className="action-card">
            <span className="action-icon">📋</span>
            <span>My Bookings</span>
          </Link>
          <Link to="/dashboard/reports" className="action-card">
            <span className="action-icon">📄</span>
            <span>My Reports</span>
          </Link>
          <Link to="/dashboard/profile" className="action-card">
            <span className="action-icon">👤</span>
            <span>Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
