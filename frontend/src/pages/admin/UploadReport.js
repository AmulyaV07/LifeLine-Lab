import React, { useState, useEffect } from 'react';
import { FiUpload, FiSearch, FiCheck } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './UploadReport.css';

const UploadReport = () => {
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [selectedTest, setSelectedTest] = useState('');
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (search.length >= 3) {
      searchBookings();
    }
  }, [search]);

  const searchBookings = async () => {
    setSearchLoading(true);
    try {
      const response = await api.get(`/admin/bookings?search=${search}`);
      setBookings(response.data.bookings || response.data);
    } catch (error) {
      toast.error('Failed to search bookings');
    } finally {
      setSearchLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (selectedFile.size > 10 * 1024 * 1024) {
        toast.error('File size must be less than 10MB');
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedBooking) {
      toast.error('Please select a booking');
      return;
    }
    if (!selectedTest) {
      toast.error('Please select a test');
      return;
    }
    if (!file) {
      toast.error('Please select a file');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('booking', selectedBooking._id);
    formData.append('testName', selectedTest);
    formData.append('report', file);

    try {
      await api.post('/reports/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      toast.success('Report uploaded successfully! Patient has been notified.');
      
      // Reset form
      setSelectedBooking(null);
      setSelectedTest('');
      setFile(null);
      setSearch('');
      setBookings([]);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="upload-report">
      <div className="page-header">
        <h1><FiUpload /> Upload Report</h1>
        <p>Upload test reports for patient bookings</p>
      </div>

      <div className="upload-card">
        <form onSubmit={handleSubmit}>
          {/* Step 1: Search Booking */}
          <div className="form-section">
            <h3>1. Search Booking</h3>
            <div className="search-box">
              <FiSearch />
              <input
                type="text"
                placeholder="Search by Booking ID or Patient Name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {searchLoading && <div className="search-loading">Searching...</div>}

            {bookings.length > 0 && !selectedBooking && (
              <div className="booking-results">
                {bookings.map((booking) => (
                  <div
                    key={booking._id}
                    className="booking-option"
                    onClick={() => setSelectedBooking(booking)}
                  >
                    <div className="booking-id">{booking.bookingId}</div>
                    <div className="booking-patient">{booking.patient?.name}</div>
                    <div className="booking-date">
                      {new Date(booking.appointmentDate).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {selectedBooking && (
              <div className="selected-booking">
                <FiCheck className="check-icon" />
                <div>
                  <strong>{selectedBooking.bookingId}</strong>
                  <span>{selectedBooking.patient?.name}</span>
                </div>
                <button 
                  type="button"
                  className="change-btn"
                  onClick={() => {
                    setSelectedBooking(null);
                    setSelectedTest('');
                  }}
                >
                  Change
                </button>
              </div>
            )}
          </div>

          {/* Step 2: Select Test */}
          {selectedBooking && (
            <div className="form-section">
              <h3>2. Select Test</h3>
              <div className="test-options">
                {selectedBooking.tests.map((test, index) => (
                  <label
                    key={index}
                    className={`test-option ${selectedTest === test.name ? 'active' : ''}`}
                  >
                    <input
                      type="radio"
                      name="test"
                      value={test.name}
                      checked={selectedTest === test.name}
                      onChange={(e) => setSelectedTest(e.target.value)}
                    />
                    <span>{test.name}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Upload File */}
          {selectedTest && (
            <div className="form-section">
              <h3>3. Upload Report File</h3>
              <div className="file-upload">
                <input
                  type="file"
                  id="reportFile"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                />
                <label htmlFor="reportFile" className="file-label">
                  <FiUpload />
                  {file ? (
                    <span>{file.name}</span>
                  ) : (
                    <span>Click to upload or drag and drop<br />PDF, JPG, PNG (Max 10MB)</span>
                  )}
                </label>
              </div>
            </div>
          )}

          {/* Submit */}
          {file && (
            <button 
              type="submit" 
              className="btn btn-primary btn-lg"
              disabled={loading}
            >
              {loading ? 'Uploading...' : 'Upload Report'}
            </button>
          )}
        </form>
      </div>
    </div>
  );
};

export default UploadReport;
