import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiFileText, FiSearch, FiPrinter, FiSend, FiUser, FiCalendar, FiPlus, FiTrash2, FiCheck, FiDownload } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './GenerateReport.css';

const testParameters = {
  cbc: [
    { name: 'Hemoglobin', unit: 'g/dL', normalRange: '12.0 - 16.0 (F), 14.0 - 18.0 (M)' },
    { name: 'RBC Count', unit: 'million/µL', normalRange: '4.5 - 5.5' },
    { name: 'WBC Count', unit: '/µL', normalRange: '4000 - 11000' },
    { name: 'Platelet Count', unit: '/µL', normalRange: '150000 - 400000' },
    { name: 'Hematocrit (PCV)', unit: '%', normalRange: '36 - 46 (F), 40 - 54 (M)' },
    { name: 'MCV', unit: 'fL', normalRange: '80 - 100' },
    { name: 'MCH', unit: 'pg', normalRange: '27 - 32' },
    { name: 'MCHC', unit: 'g/dL', normalRange: '32 - 36' },
    { name: 'RDW', unit: '%', normalRange: '11.5 - 14.5' },
    { name: 'Neutrophils', unit: '%', normalRange: '40 - 70' },
    { name: 'Lymphocytes', unit: '%', normalRange: '20 - 40' },
    { name: 'Monocytes', unit: '%', normalRange: '2 - 8' },
    { name: 'Eosinophils', unit: '%', normalRange: '1 - 6' },
    { name: 'Basophils', unit: '%', normalRange: '0 - 1' },
  ],
  diabetes: [
    { name: 'Fasting Blood Sugar', unit: 'mg/dL', normalRange: '70 - 100' },
    { name: 'Random Blood Sugar', unit: 'mg/dL', normalRange: '70 - 140' },
    { name: 'Post-Prandial Blood Sugar', unit: 'mg/dL', normalRange: '< 140' },
    { name: 'HbA1c', unit: '%', normalRange: '< 5.7' },
  ],
  lipid: [
    { name: 'Total Cholesterol', unit: 'mg/dL', normalRange: '< 200' },
    { name: 'LDL Cholesterol', unit: 'mg/dL', normalRange: '< 100' },
    { name: 'HDL Cholesterol', unit: 'mg/dL', normalRange: '> 40 (M), > 50 (F)' },
    { name: 'VLDL', unit: 'mg/dL', normalRange: '5 - 40' },
    { name: 'Triglycerides', unit: 'mg/dL', normalRange: '< 150' },
    { name: 'Cholesterol/HDL Ratio', unit: '', normalRange: '< 5' },
  ],
  liver: [
    { name: 'SGOT (AST)', unit: 'U/L', normalRange: '8 - 45' },
    { name: 'SGPT (ALT)', unit: 'U/L', normalRange: '7 - 56' },
    { name: 'Alkaline Phosphatase', unit: 'U/L', normalRange: '44 - 147' },
    { name: 'Total Bilirubin', unit: 'mg/dL', normalRange: '0.1 - 1.2' },
    { name: 'Direct Bilirubin', unit: 'mg/dL', normalRange: '0 - 0.3' },
    { name: 'Indirect Bilirubin', unit: 'mg/dL', normalRange: '0.1 - 0.9' },
    { name: 'Total Protein', unit: 'g/dL', normalRange: '6.0 - 8.3' },
    { name: 'Albumin', unit: 'g/dL', normalRange: '3.5 - 5.0' },
    { name: 'Globulin', unit: 'g/dL', normalRange: '2.0 - 3.5' },
    { name: 'A/G Ratio', unit: '', normalRange: '1.0 - 2.5' },
  ],
  kidney: [
    { name: 'Serum Creatinine', unit: 'mg/dL', normalRange: '0.7 - 1.3' },
    { name: 'Blood Urea', unit: 'mg/dL', normalRange: '15 - 40' },
    { name: 'BUN', unit: 'mg/dL', normalRange: '7 - 20' },
    { name: 'Uric Acid', unit: 'mg/dL', normalRange: '3.5 - 7.0' },
    { name: 'eGFR', unit: 'mL/min/1.73m²', normalRange: '> 90' },
  ],
  electrolytes: [
    { name: 'Sodium', unit: 'mEq/L', normalRange: '136 - 145' },
    { name: 'Potassium', unit: 'mEq/L', normalRange: '3.5 - 5.0' },
    { name: 'Chloride', unit: 'mEq/L', normalRange: '98 - 106' },
    { name: 'Calcium', unit: 'mg/dL', normalRange: '8.5 - 10.5' },
    { name: 'Phosphorus', unit: 'mg/dL', normalRange: '2.5 - 4.5' },
    { name: 'Magnesium', unit: 'mg/dL', normalRange: '1.7 - 2.2' },
  ],
  hormones: [
    { name: 'TSH', unit: 'µIU/mL', normalRange: '0.4 - 4.0' },
    { name: 'T3', unit: 'ng/dL', normalRange: '80 - 200' },
    { name: 'T4', unit: 'µg/dL', normalRange: '5.0 - 12.0' },
    { name: 'Free T3', unit: 'pg/mL', normalRange: '2.0 - 4.4' },
    { name: 'Free T4', unit: 'ng/dL', normalRange: '0.8 - 1.8' },
  ],
  vitamins: [
    { name: 'Vitamin D', unit: 'ng/mL', normalRange: '30 - 100' },
    { name: 'Vitamin B12', unit: 'pg/mL', normalRange: '200 - 900' },
    { name: 'Iron', unit: 'µg/dL', normalRange: '60 - 170' },
    { name: 'Ferritin', unit: 'ng/mL', normalRange: '12 - 300' },
    { name: 'TIBC', unit: 'µg/dL', normalRange: '250 - 370' },
  ],
  cardiac: [
    { name: 'Troponin I', unit: 'ng/mL', normalRange: '< 0.04' },
    { name: 'Troponin T', unit: 'ng/mL', normalRange: '< 0.01' },
    { name: 'CK-MB', unit: 'U/L', normalRange: '0 - 25' },
    { name: 'Total CPK', unit: 'U/L', normalRange: '30 - 200' },
    { name: 'BNP', unit: 'pg/mL', normalRange: '< 100' },
  ],
  coagulation: [
    { name: 'PT', unit: 'seconds', normalRange: '11 - 15' },
    { name: 'INR', unit: '', normalRange: '0.8 - 1.2' },
    { name: 'aPTT', unit: 'seconds', normalRange: '25 - 35' },
    { name: 'D-Dimer', unit: 'ng/mL', normalRange: '< 500' },
  ],
  infection: [
    { name: 'ESR', unit: 'mm/hr', normalRange: '0 - 20' },
    { name: 'CRP', unit: 'mg/L', normalRange: '< 10' },
    { name: 'Procalcitonin', unit: 'ng/mL', normalRange: '< 0.5' },
  ],
  cancer: [
    { name: 'PSA', unit: 'ng/mL', normalRange: '< 4.0' },
    { name: 'CA-125', unit: 'U/mL', normalRange: '< 35' },
    { name: 'CA-19-9', unit: 'U/mL', normalRange: '< 37' },
    { name: 'AFP', unit: 'ng/mL', normalRange: '< 10' },
    { name: 'CEA', unit: 'ng/mL', normalRange: '< 5' },
  ],
};

const GenerateReport = () => {
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [search, setSearch] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  
  // Report data
  const [patientInfo, setPatientInfo] = useState({
    name: '',
    age: '',
    gender: '',
    phone: '',
    email: '',
    referredBy: '',
    sampleCollectedOn: new Date().toISOString().split('T')[0],
    reportDate: new Date().toISOString().split('T')[0],
  });
  
  const [selectedTests, setSelectedTests] = useState([]);
  const [testResults, setTestResults] = useState({});
  const [remarks, setRemarks] = useState('');
  const [generatedReportUrl, setGeneratedReportUrl] = useState(null);

  useEffect(() => {
    if (search.length >= 3) {
      searchBookings();
    } else {
      setBookings([]);
    }
  }, [search]);

  const searchBookings = async () => {
    setSearchLoading(true);
    try {
      const response = await api.get(`/admin/bookings?search=${search}`);
      const data = Array.isArray(response.data) ? response.data : response.data?.bookings || [];
      setBookings(data);
    } catch (error) {
      toast.error('Failed to search bookings');
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSelectBooking = (booking) => {
    setSelectedBooking(booking);
    setPatientInfo({
      name: booking.patient?.name || '',
      age: booking.patient?.age || '',
      gender: booking.patient?.gender || '',
      phone: booking.patient?.phone || '',
      email: booking.patient?.email || '',
      referredBy: '',
      sampleCollectedOn: new Date().toISOString().split('T')[0],
      reportDate: new Date().toISOString().split('T')[0],
    });
    
    // Auto-select tests from booking
    if (booking.tests && booking.tests.length > 0) {
      const bookedTests = booking.tests.map(t => t.name || t.test?.name).filter(Boolean);
      setSelectedTests(bookedTests);
    }
    
    setStep(2);
  };

  const handleAddTest = (category) => {
    const params = testParameters[category];
    if (params) {
      const testName = category.charAt(0).toUpperCase() + category.slice(1);
      if (!selectedTests.includes(testName)) {
        setSelectedTests([...selectedTests, testName]);
        // Initialize test results for this category
        const initialResults = {};
        params.forEach(param => {
          initialResults[param.name] = '';
        });
        setTestResults(prev => ({
          ...prev,
          [category]: initialResults
        }));
      }
    }
  };

  const handleRemoveTest = (testName) => {
    setSelectedTests(selectedTests.filter(t => t !== testName));
    const category = testName.toLowerCase();
    const newResults = { ...testResults };
    delete newResults[category];
    setTestResults(newResults);
  };

  const handleResultChange = (category, paramName, value) => {
    setTestResults(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [paramName]: value
      }
    }));
  };

  const getCategoryFromTestName = (testName) => {
    const lowerName = testName.toLowerCase();
    if (lowerName.includes('cbc') || lowerName.includes('blood count') || lowerName.includes('hemoglobin')) return 'cbc';
    if (lowerName.includes('sugar') || lowerName.includes('glucose') || lowerName.includes('hba1c') || lowerName.includes('diabetes')) return 'diabetes';
    if (lowerName.includes('lipid') || lowerName.includes('cholesterol') || lowerName.includes('triglyceride')) return 'lipid';
    if (lowerName.includes('liver') || lowerName.includes('sgot') || lowerName.includes('sgpt') || lowerName.includes('bilirubin')) return 'liver';
    if (lowerName.includes('kidney') || lowerName.includes('creatinine') || lowerName.includes('urea')) return 'kidney';
    if (lowerName.includes('electrolyte') || lowerName.includes('sodium') || lowerName.includes('potassium')) return 'electrolytes';
    if (lowerName.includes('thyroid') || lowerName.includes('tsh') || lowerName.includes('t3') || lowerName.includes('t4') || lowerName.includes('hormone')) return 'hormones';
    if (lowerName.includes('vitamin') || lowerName.includes('iron') || lowerName.includes('ferritin')) return 'vitamins';
    if (lowerName.includes('cardiac') || lowerName.includes('troponin') || lowerName.includes('ck-mb')) return 'cardiac';
    if (lowerName.includes('coagulation') || lowerName.includes('pt') || lowerName.includes('inr')) return 'coagulation';
    if (lowerName.includes('infection') || lowerName.includes('esr') || lowerName.includes('crp')) return 'infection';
    if (lowerName.includes('cancer') || lowerName.includes('tumor') || lowerName.includes('psa') || lowerName.includes('cea')) return 'cancer';
    return null;
  };

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      const reportData = {
        bookingId: selectedBooking?._id,
        patient: patientInfo,
        tests: Object.entries(testResults).map(([category, results]) => ({
          category,
          categoryName: category.charAt(0).toUpperCase() + category.slice(1),
          parameters: testParameters[category]?.map(param => ({
            name: param.name,
            value: results[param.name] || '',
            unit: param.unit,
            normalRange: param.normalRange,
            isAbnormal: isValueAbnormal(results[param.name], param.normalRange)
          })) || []
        })),
        remarks,
        sendEmail: false
      };

      const response = await api.post('/reports/generate', reportData);
      
      if (response.data.success) {
        setGeneratedReportUrl(response.data.reportUrl);
        toast.success('Report generated successfully!');
        setStep(4);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to generate report');
    } finally {
      setLoading(false);
    }
  };

  const handlePrintReport = () => {
    if (generatedReportUrl) {
      window.open(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}${generatedReportUrl}`, '_blank');
    }
  };

  const handleSendEmail = async () => {
    setLoading(true);
    try {
      const response = await api.post('/reports/send-email', {
        reportUrl: generatedReportUrl,
        patientEmail: patientInfo.email,
        patientName: patientInfo.name,
        bookingId: selectedBooking?._id
      });

      if (response.data.success) {
        toast.success(`Report sent to ${patientInfo.email}`);
      }
    } catch (error) {
      toast.error('Failed to send email');
    } finally {
      setLoading(false);
    }
  };

  const isValueAbnormal = (value, normalRange) => {
    if (!value || !normalRange) return false;
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return false;

    // Parse normal range
    if (normalRange.includes('-')) {
      const [min, max] = normalRange.split('-').map(s => parseFloat(s.trim()));
      if (!isNaN(min) && !isNaN(max)) {
        return numValue < min || numValue > max;
      }
    }
    if (normalRange.startsWith('<')) {
      const max = parseFloat(normalRange.replace('<', '').trim());
      return !isNaN(max) && numValue >= max;
    }
    if (normalRange.startsWith('>')) {
      const min = parseFloat(normalRange.replace('>', '').trim());
      return !isNaN(min) && numValue <= min;
    }
    return false;
  };

  const resetForm = () => {
    setSelectedBooking(null);
    setPatientInfo({
      name: '',
      age: '',
      gender: '',
      phone: '',
      email: '',
      referredBy: '',
      sampleCollectedOn: new Date().toISOString().split('T')[0],
      reportDate: new Date().toISOString().split('T')[0],
    });
    setSelectedTests([]);
    setTestResults({});
    setRemarks('');
    setGeneratedReportUrl(null);
    setSearch('');
    setBookings([]);
    setStep(1);
  };

  return (
    <div className="generate-report">
      <div className="page-header">
        <h1><FiFileText /> Generate Lab Report</h1>
        <p>Create professional lab reports with test results</p>
      </div>

      {/* Progress Steps */}
      <div className="progress-steps">
        <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
          <span className="step-number">1</span>
          <span className="step-label">Select Patient</span>
        </div>
        <div className={`step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
          <span className="step-number">2</span>
          <span className="step-label">Patient Info</span>
        </div>
        <div className={`step ${step >= 3 ? 'active' : ''} ${step > 3 ? 'completed' : ''}`}>
          <span className="step-number">3</span>
          <span className="step-label">Enter Results</span>
        </div>
        <div className={`step ${step >= 4 ? 'active' : ''}`}>
          <span className="step-number">4</span>
          <span className="step-label">Generate & Send</span>
        </div>
      </div>

      {/* Step 1: Search and Select Patient */}
      {step === 1 && (
        <motion.div
          className="step-content"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="search-section">
            <h3>Search Booking / Patient</h3>
            <div className="search-box">
              <FiSearch />
              <input
                type="text"
                placeholder="Search by booking ID, patient name, or phone..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {searchLoading && <div className="loading-small">Searching...</div>}

            {bookings.length > 0 && (
              <div className="booking-results">
                {bookings.map((booking) => (
                  <div
                    key={booking._id}
                    className="booking-card"
                    onClick={() => handleSelectBooking(booking)}
                  >
                    <div className="booking-info">
                      <FiUser className="icon" />
                      <div>
                        <strong>{booking.patient?.name}</strong>
                        <span className="booking-id">{booking.bookingId}</span>
                      </div>
                    </div>
                    <div className="booking-meta">
                      <span>{booking.patient?.phone}</span>
                      <span><FiCalendar /> {new Date(booking.appointmentDate).toLocaleDateString()}</span>
                    </div>
                    <div className="booking-tests">
                      {(booking.tests || []).slice(0, 3).map((t, i) => (
                        <span key={i} className="test-badge">{t.name || t.test?.name}</span>
                      ))}
                      {(booking.tests || []).length > 3 && (
                        <span className="test-badge more">+{booking.tests.length - 3} more</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="or-divider">
              <span>OR</span>
            </div>

            <button className="btn-secondary" onClick={() => setStep(2)}>
              <FiPlus /> Create New Report (Without Booking)
            </button>
          </div>
        </motion.div>
      )}

      {/* Step 2: Patient Information */}
      {step === 2 && (
        <motion.div
          className="step-content"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="patient-form">
            <h3>Patient Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Patient Name *</label>
                <input
                  type="text"
                  value={patientInfo.name}
                  onChange={(e) => setPatientInfo({ ...patientInfo, name: e.target.value })}
                  placeholder="Enter patient name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Age *</label>
                <input
                  type="number"
                  value={patientInfo.age}
                  onChange={(e) => setPatientInfo({ ...patientInfo, age: e.target.value })}
                  placeholder="Age"
                  required
                />
              </div>
              <div className="form-group">
                <label>Gender *</label>
                <select
                  value={patientInfo.gender}
                  onChange={(e) => setPatientInfo({ ...patientInfo, gender: e.target.value })}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>Phone *</label>
                <input
                  type="tel"
                  value={patientInfo.phone}
                  onChange={(e) => setPatientInfo({ ...patientInfo, phone: e.target.value })}
                  placeholder="Phone number"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input
                  type="email"
                  value={patientInfo.email}
                  onChange={(e) => setPatientInfo({ ...patientInfo, email: e.target.value })}
                  placeholder="Email address"
                  required
                />
              </div>
              <div className="form-group">
                <label>Referred By</label>
                <input
                  type="text"
                  value={patientInfo.referredBy}
                  onChange={(e) => setPatientInfo({ ...patientInfo, referredBy: e.target.value })}
                  placeholder="Doctor / Self"
                />
              </div>
              <div className="form-group">
                <label>Sample Collected On</label>
                <input
                  type="date"
                  value={patientInfo.sampleCollectedOn}
                  onChange={(e) => setPatientInfo({ ...patientInfo, sampleCollectedOn: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Report Date</label>
                <input
                  type="date"
                  value={patientInfo.reportDate}
                  onChange={(e) => setPatientInfo({ ...patientInfo, reportDate: e.target.value })}
                />
              </div>
            </div>

            <div className="form-actions">
              <button className="btn-secondary" onClick={() => setStep(1)}>Back</button>
              <button 
                className="btn-primary" 
                onClick={() => setStep(3)}
                disabled={!patientInfo.name || !patientInfo.age || !patientInfo.gender}
              >
                Continue to Test Results
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Step 3: Enter Test Results */}
      {step === 3 && (
        <motion.div
          className="step-content"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="test-results-section">
            <h3>Select Tests & Enter Results</h3>
            
            {/* Test Category Selector */}
            <div className="test-category-selector">
              <label>Add Test Category:</label>
              <div className="category-buttons">
                {Object.keys(testParameters).map(category => (
                  <button
                    key={category}
                    className={`category-btn ${testResults[category] ? 'selected' : ''}`}
                    onClick={() => handleAddTest(category)}
                  >
                    {category.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Test Results Forms */}
            {Object.entries(testResults).map(([category, results]) => (
              <div key={category} className="test-category-card">
                <div className="category-header">
                  <h4>{category.toUpperCase()} Test Results</h4>
                  <button 
                    className="btn-remove"
                    onClick={() => {
                      const newResults = { ...testResults };
                      delete newResults[category];
                      setTestResults(newResults);
                    }}
                  >
                    <FiTrash2 /> Remove
                  </button>
                </div>
                <div className="parameters-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Result</th>
                        <th>Unit</th>
                        <th>Normal Range</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {testParameters[category]?.map(param => (
                        <tr key={param.name} className={isValueAbnormal(results[param.name], param.normalRange) ? 'abnormal' : ''}>
                          <td>{param.name}</td>
                          <td>
                            <input
                              type="text"
                              value={results[param.name] || ''}
                              onChange={(e) => handleResultChange(category, param.name, e.target.value)}
                              placeholder="Enter value"
                            />
                          </td>
                          <td>{param.unit}</td>
                          <td>{param.normalRange}</td>
                          <td>
                            {results[param.name] && (
                              <span className={`status ${isValueAbnormal(results[param.name], param.normalRange) ? 'abnormal' : 'normal'}`}>
                                {isValueAbnormal(results[param.name], param.normalRange) ? 'Abnormal' : 'Normal'}
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}

            {Object.keys(testResults).length === 0 && (
              <div className="no-tests-message">
                <p>Please select at least one test category from above to enter results.</p>
              </div>
            )}

            {/* Remarks */}
            <div className="remarks-section">
              <label>Remarks / Notes</label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Add any remarks or notes for the report..."
                rows={4}
              />
            </div>

            <div className="form-actions">
              <button className="btn-secondary" onClick={() => setStep(2)}>Back</button>
              <button 
                className="btn-primary" 
                onClick={handleGenerateReport}
                disabled={loading || Object.keys(testResults).length === 0}
              >
                {loading ? 'Generating...' : 'Generate Report'}
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Step 4: Report Generated */}
      {step === 4 && (
        <motion.div
          className="step-content"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="report-generated">
            <div className="success-icon">
              <FiCheck />
            </div>
            <h2>Report Generated Successfully!</h2>
            <p>The lab report for <strong>{patientInfo.name}</strong> has been created.</p>

            <div className="action-buttons">
              <button className="btn-action print" onClick={handlePrintReport}>
                <FiPrinter /> View / Print Report
              </button>
              <button className="btn-action download" onClick={handlePrintReport}>
                <FiDownload /> Download PDF
              </button>
              <button 
                className="btn-action email" 
                onClick={handleSendEmail}
                disabled={loading || !patientInfo.email}
              >
                <FiSend /> {loading ? 'Sending...' : `Send to ${patientInfo.email}`}
              </button>
            </div>

            <button className="btn-new-report" onClick={resetForm}>
              <FiPlus /> Generate Another Report
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default GenerateReport;
