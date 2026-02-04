import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiFileText, FiSearch, FiDownload, FiTrash2, FiCalendar } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './AdminReports.css';

const AdminReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await api.get('/admin/reports');
      setReports(response.data);
    } catch (error) {
      toast.error('Failed to fetch reports');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this report?')) {
      try {
        await api.delete(`/reports/${id}`);
        toast.success('Report deleted successfully');
        fetchReports();
      } catch (error) {
        toast.error('Failed to delete report');
      }
    }
  };

  const filteredReports = reports.filter(report =>
    report.testName?.toLowerCase().includes(search.toLowerCase()) ||
    report.booking?.bookingId?.toLowerCase().includes(search.toLowerCase()) ||
    report.user?.name?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="admin-reports">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-reports">
      <div className="page-header">
        <h1><FiFileText /> Manage Reports</h1>
        <span className="total-count">{reports.length} reports</span>
      </div>

      {/* Search */}
      <div className="search-bar">
        <FiSearch />
        <input
          type="text"
          placeholder="Search by test name, booking ID, or patient name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Reports Table */}
      <div className="table-card">
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Test Name</th>
                <th>Booking ID</th>
                <th>Patient</th>
                <th>Uploaded On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReports.map((report, index) => (
                <motion.tr
                  key={report._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.02 }}
                >
                  <td>
                    <div className="test-info">
                      <FiFileText className="test-icon" />
                      <span>{report.testName}</span>
                    </div>
                  </td>
                  <td>
                    <strong>{report.booking?.bookingId || 'N/A'}</strong>
                  </td>
                  <td>{report.user?.name || 'N/A'}</td>
                  <td>
                    <span className="date">
                      <FiCalendar />
                      {new Date(report.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <a 
                        href={`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/reports/download/${report._id}`}
                        className="btn btn-sm btn-secondary"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FiDownload />
                      </a>
                      <button 
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(report._id)}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
