import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiFileText, FiDownload, FiCalendar, FiSearch } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './MyReports.css';

const MyReports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const response = await api.get('/reports/my');
      setReports(response.data);
    } catch (error) {
      toast.error('Failed to fetch reports');
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (reportId, testName) => {
    try {
      const response = await api.get(`/reports/download/${reportId}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${testName}_report.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      toast.error('Failed to download report');
    }
  };

  const filteredReports = reports.filter(report =>
    report.testName.toLowerCase().includes(search.toLowerCase()) ||
    report.booking?.bookingId?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="reports-page">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="reports-page">
      <div className="page-header">
        <h1>My Reports</h1>
      </div>

      {/* Search */}
      <div className="search-bar">
        <FiSearch />
        <input
          type="text"
          placeholder="Search reports..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Reports List */}
      {filteredReports.length === 0 ? (
        <div className="empty-state">
          <FiFileText />
          <h3>No Reports Found</h3>
          <p>{search ? 'No reports match your search' : 'You don\'t have any reports yet'}</p>
        </div>
      ) : (
        <div className="reports-list">
          {filteredReports.map((report, index) => (
            <motion.div
              key={report._id}
              className="report-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="report-icon">
                <FiFileText />
              </div>
              <div className="report-info">
                <h3>{report.testName}</h3>
                {report.booking && (
                  <span className="booking-ref">Booking: {report.booking.bookingId}</span>
                )}
                <div className="report-meta">
                  <span><FiCalendar /> {new Date(report.createdAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  })}</span>
                </div>
              </div>
              <button 
                className="btn btn-primary"
                onClick={() => handleDownload(report._id, report.testName)}
              >
                <FiDownload /> Download
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyReports;
