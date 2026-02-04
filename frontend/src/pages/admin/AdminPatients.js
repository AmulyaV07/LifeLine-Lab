import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiSearch, FiMail, FiPhone, FiCalendar } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './AdminPatients.css';

const AdminPatients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const response = await api.get('/admin/patients');
      setPatients(Array.isArray(response.data) ? response.data : response.data?.patients || []);
    } catch (error) {
      toast.error('Failed to fetch patients');
      setPatients([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredPatients = (patients || []).filter(patient =>
    patient.name?.toLowerCase().includes(search.toLowerCase()) ||
    patient.email?.toLowerCase().includes(search.toLowerCase()) ||
    patient.phone?.includes(search)
  );

  if (loading) {
    return (
      <div className="admin-patients">
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-patients">
      <div className="page-header">
        <h1><FiUsers /> Manage Patients</h1>
        <span className="total-count">{patients.length} patients</span>
      </div>

      {/* Search */}
      <div className="search-bar">
        <FiSearch />
        <input
          type="text"
          placeholder="Search by name, email, or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Patients Grid */}
      {filteredPatients.length === 0 ? (
        <div className="empty-state">
          <FiUsers />
          <h3>No Patients Found</h3>
          <p>{search ? 'No patients match your search' : 'No patients registered yet'}</p>
        </div>
      ) : (
        <div className="patients-grid">
          {filteredPatients.map((patient, index) => (
            <motion.div
              key={patient._id}
              className="patient-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className="patient-avatar">
                {patient.name?.charAt(0).toUpperCase()}
              </div>
              <div className="patient-info">
                <h3>{patient.name}</h3>
                <div className="patient-contact">
                  <span><FiMail /> {patient.email}</span>
                  <span><FiPhone /> {patient.phone || 'N/A'}</span>
                </div>
                <div className="patient-meta">
                  <span><FiCalendar /> Joined {new Date(patient.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="patient-stats">
                <div className="stat">
                  <span className="value">{patient.bookingsCount || 0}</span>
                  <span className="label">Bookings</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminPatients;
