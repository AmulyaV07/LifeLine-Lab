import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiPrinter, FiSend, FiPlus, FiTrash2, FiSave, FiRefreshCw } from 'react-icons/fi';
import api from '../../services/api';
import toast from 'react-hot-toast';
import './LabReport.css';

// All test templates based on your PMD files
const testTemplates = {
  cbc: {
    name: 'Complete Blood Count (CBC)',
    parameters: [
      { name: 'Haemoglobin (Hb)', unit: 'gm/dl', maleRange: '14.0 - 18.0', femaleRange: '12.0 - 16.0' },
      { name: 'Total RBC Count', unit: 'million/cumm', maleRange: '4.5 - 5.5', femaleRange: '4.0 - 5.0' },
      { name: 'Total WBC Count', unit: '/cumm', range: '4000 - 11000' },
      { name: 'Platelet Count', unit: '/cumm', range: '1,50,000 - 4,00,000' },
      { name: 'PCV / Hematocrit', unit: '%', maleRange: '40 - 54', femaleRange: '36 - 46' },
      { name: 'MCV', unit: 'fl', range: '80 - 100' },
      { name: 'MCH', unit: 'pg', range: '27 - 32' },
      { name: 'MCHC', unit: 'gm/dl', range: '32 - 36' },
      { name: 'RDW', unit: '%', range: '11.5 - 14.5' },
    ]
  },
  dlc: {
    name: 'Differential Leucocyte Count (DLC)',
    parameters: [
      { name: 'Neutrophils', unit: '%', range: '40 - 70' },
      { name: 'Lymphocytes', unit: '%', range: '20 - 40' },
      { name: 'Monocytes', unit: '%', range: '2 - 8' },
      { name: 'Eosinophils', unit: '%', range: '1 - 6' },
      { name: 'Basophils', unit: '%', range: '0 - 1' },
    ]
  },
  esr: {
    name: 'ESR (Erythrocyte Sedimentation Rate)',
    parameters: [
      { name: 'ESR', unit: 'mm/1st hr', maleRange: '0 - 10', femaleRange: '0 - 20' },
    ]
  },
  hemoglobin: {
    name: 'Haemoglobin',
    parameters: [
      { name: 'Haemoglobin (Hb)', unit: 'gm/dl', maleRange: '14.0 - 18.0', femaleRange: '12.0 - 16.0' },
    ]
  },
  bloodGroup: {
    name: 'Blood Group & Rh Typing',
    parameters: [
      { name: 'ABO Blood Group', unit: '', range: 'A / B / AB / O' },
      { name: 'Rh (D) Factor', unit: '', range: 'Positive / Negative' },
    ]
  },
  btCt: {
    name: 'BT & CT',
    parameters: [
      { name: 'Bleeding Time (BT)', unit: 'minutes', range: '1 - 5' },
      { name: 'Clotting Time (CT)', unit: 'minutes', range: '3 - 8' },
    ]
  },
  platelets: {
    name: 'Platelet Count',
    parameters: [
      { name: 'Platelet Count', unit: '/cumm', range: '1,50,000 - 4,00,000' },
    ]
  },
  aec: {
    name: 'Absolute Eosinophil Count (AEC)',
    parameters: [
      { name: 'Absolute Eosinophil Count', unit: '/cumm', range: '40 - 440' },
    ]
  },
  mp: {
    name: 'Malaria Parasite (MP)',
    parameters: [
      { name: 'MP (Slide Method)', unit: '', range: 'Negative' },
      { name: 'MP Card Test', unit: '', range: 'Negative' },
    ]
  },
  glucose: {
    name: 'Blood Glucose',
    parameters: [
      { name: 'Fasting Blood Sugar', unit: 'mg/dl', range: '70 - 100' },
      { name: 'Random Blood Sugar', unit: 'mg/dl', range: '70 - 140' },
      { name: 'Post Prandial (PP)', unit: 'mg/dl', range: '< 140' },
    ]
  },
  ogtt: {
    name: 'Oral Glucose Tolerance Test (OGTT)',
    parameters: [
      { name: 'Fasting', unit: 'mg/dl', range: '70 - 100' },
      { name: 'After 1 Hour', unit: 'mg/dl', range: '< 180' },
      { name: 'After 2 Hours', unit: 'mg/dl', range: '< 140' },
    ]
  },
  kft: {
    name: 'Kidney Function Test (KFT)',
    parameters: [
      { name: 'Blood Urea', unit: 'mg/dl', range: '15 - 40' },
      { name: 'Serum Creatinine', unit: 'mg/dl', range: '0.6 - 1.2' },
      { name: 'Serum Uric Acid', unit: 'mg/dl', maleRange: '3.5 - 7.0', femaleRange: '2.5 - 6.0' },
      { name: 'BUN', unit: 'mg/dl', range: '7 - 20' },
    ]
  },
  urea: {
    name: 'Blood Urea',
    parameters: [
      { name: 'Blood Urea', unit: 'mg/dl', range: '15 - 40' },
    ]
  },
  creatinine: {
    name: 'Serum Creatinine',
    parameters: [
      { name: 'Serum Creatinine', unit: 'mg/dl', range: '0.6 - 1.2' },
    ]
  },
  uricAcid: {
    name: 'Serum Uric Acid',
    parameters: [
      { name: 'Serum Uric Acid', unit: 'mg/dl', maleRange: '3.5 - 7.0', femaleRange: '2.5 - 6.0' },
    ]
  },
  lft: {
    name: 'Liver Function Test (LFT)',
    parameters: [
      { name: 'Total Bilirubin', unit: 'mg/dl', range: '0.2 - 1.0' },
      { name: 'Direct Bilirubin', unit: 'mg/dl', range: '0.0 - 0.2' },
      { name: 'Indirect Bilirubin', unit: 'mg/dl', range: '0.2 - 0.8' },
      { name: 'SGOT (AST)', unit: 'U/L', range: '5 - 40' },
      { name: 'SGPT (ALT)', unit: 'U/L', range: '5 - 40' },
      { name: 'Alkaline Phosphatase', unit: 'U/L', range: '44 - 147' },
      { name: 'Total Protein', unit: 'gm/dl', range: '6.0 - 8.3' },
      { name: 'Albumin', unit: 'gm/dl', range: '3.5 - 5.0' },
      { name: 'Globulin', unit: 'gm/dl', range: '2.0 - 3.5' },
      { name: 'A/G Ratio', unit: '', range: '1.0 - 2.5' },
    ]
  },
  bilirubin: {
    name: 'Serum Bilirubin',
    parameters: [
      { name: 'Total Bilirubin', unit: 'mg/dl', range: '0.2 - 1.0' },
      { name: 'Direct Bilirubin', unit: 'mg/dl', range: '0.0 - 0.2' },
      { name: 'Indirect Bilirubin', unit: 'mg/dl', range: '0.2 - 0.8' },
    ]
  },
  sgotSgpt: {
    name: 'SGOT & SGPT',
    parameters: [
      { name: 'SGOT (AST)', unit: 'U/L', range: '5 - 40' },
      { name: 'SGPT (ALT)', unit: 'U/L', range: '5 - 40' },
    ]
  },
  lipid: {
    name: 'Lipid Profile',
    parameters: [
      { name: 'Total Cholesterol', unit: 'mg/dl', range: '< 200' },
      { name: 'Triglycerides', unit: 'mg/dl', range: '< 150' },
      { name: 'HDL Cholesterol', unit: 'mg/dl', range: '> 40' },
      { name: 'LDL Cholesterol', unit: 'mg/dl', range: '< 100' },
      { name: 'VLDL Cholesterol', unit: 'mg/dl', range: '< 40' },
      { name: 'Total Chol/HDL Ratio', unit: '', range: '< 5.0' },
    ]
  },
  cholesterol: {
    name: 'Cholesterol',
    parameters: [
      { name: 'Total Cholesterol', unit: 'mg/dl', range: '< 200' },
    ]
  },
  triglycerides: {
    name: 'Triglycerides',
    parameters: [
      { name: 'Triglycerides', unit: 'mg/dl', range: '< 150' },
    ]
  },
  calcium: {
    name: 'Serum Calcium',
    parameters: [
      { name: 'Serum Calcium', unit: 'mg/dl', range: '8.5 - 10.5' },
    ]
  },
  amylase: {
    name: 'Serum Amylase',
    parameters: [
      { name: 'Serum Amylase', unit: 'U/L', range: '25 - 125' },
    ]
  },
  widal: {
    name: 'Widal Test',
    parameters: [
      { name: 'Salmonella Typhi O', unit: '', range: '< 1:80' },
      { name: 'Salmonella Typhi H', unit: '', range: '< 1:80' },
      { name: 'Salmonella Paratyphi AH', unit: '', range: '< 1:80' },
      { name: 'Salmonella Paratyphi BH', unit: '', range: '< 1:80' },
    ]
  },
  typhidot: {
    name: 'Typhidot IgM/IgG',
    parameters: [
      { name: 'Typhidot IgM', unit: '', range: 'Negative' },
      { name: 'Typhidot IgG', unit: '', range: 'Negative' },
    ]
  },
  crp: {
    name: 'C-Reactive Protein (CRP)',
    parameters: [
      { name: 'CRP', unit: 'mg/L', range: '< 6' },
    ]
  },
  raFactor: {
    name: 'RA Factor',
    parameters: [
      { name: 'Rheumatoid Factor', unit: 'IU/ml', range: '< 20' },
    ]
  },
  dengue: {
    name: 'Dengue Test',
    parameters: [
      { name: 'Dengue NS1 Antigen', unit: '', range: 'Negative' },
      { name: 'Dengue IgM Antibody', unit: '', range: 'Negative' },
      { name: 'Dengue IgG Antibody', unit: '', range: 'Negative' },
    ]
  },
  hiv: {
    name: 'HIV Antibodies Test',
    parameters: [
      { name: 'HIV 1 & 2 Antibodies', unit: '', range: 'Non-Reactive' },
    ]
  },
  hbsag: {
    name: 'HBsAg (Hepatitis B)',
    parameters: [
      { name: 'HBsAg', unit: '', range: 'Non-Reactive' },
    ]
  },
  hcv: {
    name: 'HCV (Hepatitis C)',
    parameters: [
      { name: 'HCV Antibody', unit: '', range: 'Non-Reactive' },
    ]
  },
  vdrl: {
    name: 'VDRL Test',
    parameters: [
      { name: 'VDRL', unit: '', range: 'Non-Reactive' },
    ]
  },
  urine: {
    name: 'Urine Routine Examination',
    parameters: [
      { name: 'Color', unit: '', range: 'Pale Yellow' },
      { name: 'Appearance', unit: '', range: 'Clear' },
      { name: 'Specific Gravity', unit: '', range: '1.005 - 1.030' },
      { name: 'pH', unit: '', range: '4.5 - 8.0' },
      { name: 'Protein/Albumin', unit: '', range: 'Nil' },
      { name: 'Glucose/Sugar', unit: '', range: 'Nil' },
      { name: 'Ketone Bodies', unit: '', range: 'Nil' },
      { name: 'Bilirubin', unit: '', range: 'Nil' },
      { name: 'Blood', unit: '', range: 'Nil' },
      { name: 'Urobilinogen', unit: '', range: 'Normal' },
      { name: 'Pus Cells', unit: '/HPF', range: '0 - 5' },
      { name: 'RBCs', unit: '/HPF', range: '0 - 2' },
      { name: 'Epithelial Cells', unit: '/HPF', range: 'Few' },
      { name: 'Casts', unit: '', range: 'Nil' },
      { name: 'Crystals', unit: '', range: 'Nil' },
      { name: 'Bacteria', unit: '', range: 'Nil' },
    ]
  },
  upt: {
    name: 'Urine Pregnancy Test (UPT)',
    parameters: [
      { name: 'Pregnancy Test', unit: '', range: 'Positive / Negative' },
    ]
  },
  stool: {
    name: 'Stool Examination',
    parameters: [
      { name: 'Color', unit: '', range: 'Brown' },
      { name: 'Consistency', unit: '', range: 'Formed' },
      { name: 'Mucus', unit: '', range: 'Absent' },
      { name: 'Blood', unit: '', range: 'Absent' },
      { name: 'Pus Cells', unit: '/HPF', range: 'Nil' },
      { name: 'RBCs', unit: '/HPF', range: 'Nil' },
      { name: 'Ova/Cysts', unit: '', range: 'Not Seen' },
      { name: 'Occult Blood', unit: '', range: 'Negative' },
    ]
  },
  sputum: {
    name: 'Sputum Examination',
    parameters: [
      { name: 'AFB (Acid Fast Bacilli)', unit: '', range: 'Not Seen' },
      { name: 'Gram Stain', unit: '', range: '' },
    ]
  },
  semen: {
    name: 'Semen Analysis',
    parameters: [
      { name: 'Volume', unit: 'ml', range: '1.5 - 5.0' },
      { name: 'Color', unit: '', range: 'Greyish White' },
      { name: 'Liquefaction Time', unit: 'minutes', range: '< 30' },
      { name: 'Viscosity', unit: '', range: 'Normal' },
      { name: 'pH', unit: '', range: '7.2 - 8.0' },
      { name: 'Sperm Count', unit: 'million/ml', range: '> 15' },
      { name: 'Motility (Active)', unit: '%', range: '> 40' },
      { name: 'Motility (Sluggish)', unit: '%', range: '' },
      { name: 'Non-Motile', unit: '%', range: '' },
      { name: 'Normal Forms', unit: '%', range: '> 4' },
      { name: 'Pus Cells', unit: '/HPF', range: '0 - 5' },
      { name: 'RBCs', unit: '/HPF', range: 'Nil' },
    ]
  },
  mantoux: {
    name: 'Mantoux Test',
    parameters: [
      { name: 'Induration Size', unit: 'mm', range: '< 10 (Negative)' },
      { name: 'Result', unit: '', range: 'Positive / Negative' },
    ]
  },
};

const LabReport = () => {
  const printRef = useRef();
  const [loading, setLoading] = useState(false);
  
  // Patient Info
  const [patient, setPatient] = useState({
    name: '',
    age: '',
    gender: 'male',
    phone: '',
    email: '',
    address: '',
    referredBy: '',
    sampleDate: new Date().toISOString().split('T')[0],
    reportDate: new Date().toISOString().split('T')[0],
    labNo: '',
  });

  // Selected Tests & Results
  const [selectedTests, setSelectedTests] = useState([]);
  const [showTestSelector, setShowTestSelector] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleAddTest = (testKey) => {
    const template = testTemplates[testKey];
    if (template && !selectedTests.find(t => t.key === testKey)) {
      const newTest = {
        key: testKey,
        name: template.name,
        parameters: template.parameters.map(p => ({
          ...p,
          value: '',
          range: patient.gender === 'female' && p.femaleRange ? p.femaleRange : 
                 patient.gender === 'male' && p.maleRange ? p.maleRange : p.range
        }))
      };
      setSelectedTests([...selectedTests, newTest]);
    }
    setShowTestSelector(false);
  };

  const handleRemoveTest = (testKey) => {
    setSelectedTests(selectedTests.filter(t => t.key !== testKey));
  };

  const handleValueChange = (testKey, paramIndex, value) => {
    setSelectedTests(selectedTests.map(test => {
      if (test.key === testKey) {
        const newParams = [...test.parameters];
        newParams[paramIndex] = { ...newParams[paramIndex], value };
        return { ...test, parameters: newParams };
      }
      return test;
    }));
  };

  const isAbnormal = (value, range) => {
    if (!value || !range) return false;
    const numValue = parseFloat(value);
    if (isNaN(numValue)) {
      // For text values like Positive/Negative
      if (range.toLowerCase().includes('negative') && value.toLowerCase().includes('positive')) return true;
      if (range.toLowerCase().includes('non-reactive') && value.toLowerCase().includes('reactive') && !value.toLowerCase().includes('non')) return true;
      if (range.toLowerCase().includes('nil') && value !== 'Nil' && value !== '0' && value !== '') return true;
      return false;
    }
    
    if (range.includes('-')) {
      const parts = range.replace(/,/g, '').split('-').map(s => parseFloat(s.trim()));
      if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
        return numValue < parts[0] || numValue > parts[1];
      }
    }
    if (range.startsWith('<')) {
      const max = parseFloat(range.replace(/[<,]/g, '').trim());
      return !isNaN(max) && numValue >= max;
    }
    if (range.startsWith('>')) {
      const min = parseFloat(range.replace(/[>,]/g, '').trim());
      return !isNaN(min) && numValue <= min;
    }
    return false;
  };

  const handlePrint = () => {
    setShowPreview(true);
    setTimeout(() => {
      window.print();
    }, 500);
  };

  const handleSendEmail = async () => {
    if (!patient.email) {
      toast.error('Please enter patient email');
      return;
    }
    setLoading(true);
    try {
      await api.post('/reports/send-lab-report', {
        patient,
        tests: selectedTests
      });
      toast.success(`Report sent to ${patient.email}`);
    } catch (error) {
      toast.error('Failed to send email');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    if (window.confirm('Clear all data and start fresh?')) {
      setPatient({
        name: '',
        age: '',
        gender: 'male',
        phone: '',
        email: '',
        address: '',
        referredBy: '',
        sampleDate: new Date().toISOString().split('T')[0],
        reportDate: new Date().toISOString().split('T')[0],
        labNo: '',
      });
      setSelectedTests([]);
      setShowPreview(false);
    }
  };

  const generateLabNo = () => {
    const date = new Date();
    const labNo = `LL${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`;
    setPatient({ ...patient, labNo });
  };

  // Test categories for easy selection
  const testCategories = {
    'Hematology': ['cbc', 'dlc', 'esr', 'hemoglobin', 'platelets', 'aec', 'btCt', 'bloodGroup', 'mp'],
    'Biochemistry': ['glucose', 'ogtt', 'kft', 'urea', 'creatinine', 'uricAcid', 'lft', 'bilirubin', 'sgotSgpt', 'lipid', 'cholesterol', 'triglycerides', 'calcium', 'amylase'],
    'Serology': ['widal', 'typhidot', 'crp', 'raFactor', 'dengue', 'hiv', 'hbsag', 'hcv', 'vdrl'],
    'Clinical Pathology': ['urine', 'upt', 'stool', 'sputum', 'semen', 'mantoux'],
  };

  return (
    <div className="lab-report-page">
      {/* Input Section */}
      <div className={`input-section ${showPreview ? 'hidden-print' : ''}`}>
        <div className="page-header">
          <h1>📋 Lab Report Generator</h1>
          <p>Create and print lab reports for offline patients</p>
        </div>

        {/* Patient Information */}
        <div className="section-card">
          <h3>👤 Patient Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Lab No.</label>
              <div className="input-with-btn">
                <input
                  type="text"
                  value={patient.labNo}
                  onChange={(e) => setPatient({ ...patient, labNo: e.target.value })}
                  placeholder="Lab Number"
                />
                <button type="button" onClick={generateLabNo} className="btn-generate">Auto</button>
              </div>
            </div>
            <div className="form-group">
              <label>Patient Name *</label>
              <input
                type="text"
                value={patient.name}
                onChange={(e) => setPatient({ ...patient, name: e.target.value })}
                placeholder="Enter patient name"
                required
              />
            </div>
            <div className="form-group">
              <label>Age *</label>
              <input
                type="text"
                value={patient.age}
                onChange={(e) => setPatient({ ...patient, age: e.target.value })}
                placeholder="e.g., 25 Years"
                required
              />
            </div>
            <div className="form-group">
              <label>Gender *</label>
              <select
                value={patient.gender}
                onChange={(e) => setPatient({ ...patient, gender: e.target.value })}
                required
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                type="tel"
                value={patient.phone}
                onChange={(e) => setPatient({ ...patient, phone: e.target.value })}
                placeholder="Phone number"
              />
            </div>
            <div className="form-group">
              <label>Email (for sending report)</label>
              <input
                type="email"
                value={patient.email}
                onChange={(e) => setPatient({ ...patient, email: e.target.value })}
                placeholder="patient@email.com"
              />
            </div>
            <div className="form-group full-width">
              <label>Address</label>
              <input
                type="text"
                value={patient.address}
                onChange={(e) => setPatient({ ...patient, address: e.target.value })}
                placeholder="Patient address"
              />
            </div>
            <div className="form-group">
              <label>Referred By</label>
              <input
                type="text"
                value={patient.referredBy}
                onChange={(e) => setPatient({ ...patient, referredBy: e.target.value })}
                placeholder="Dr. Name / Self"
              />
            </div>
            <div className="form-group">
              <label>Sample Date</label>
              <input
                type="date"
                value={patient.sampleDate}
                onChange={(e) => setPatient({ ...patient, sampleDate: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Report Date</label>
              <input
                type="date"
                value={patient.reportDate}
                onChange={(e) => setPatient({ ...patient, reportDate: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Test Selection */}
        <div className="section-card">
          <div className="section-header">
            <h3>🧪 Select Tests</h3>
            <button className="btn-add-test" onClick={() => setShowTestSelector(!showTestSelector)}>
              <FiPlus /> Add Test
            </button>
          </div>

          {showTestSelector && (
            <motion.div 
              className="test-selector"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
            >
              {Object.entries(testCategories).map(([category, tests]) => (
                <div key={category} className="test-category">
                  <h4>{category}</h4>
                  <div className="test-buttons">
                    {tests.map(testKey => (
                      <button
                        key={testKey}
                        className={`test-btn ${selectedTests.find(t => t.key === testKey) ? 'selected' : ''}`}
                        onClick={() => handleAddTest(testKey)}
                        disabled={selectedTests.find(t => t.key === testKey)}
                      >
                        {testTemplates[testKey]?.name}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Selected Tests */}
          {selectedTests.length > 0 && (
            <div className="selected-tests">
              {selectedTests.map((test) => (
                <div key={test.key} className="test-card">
                  <div className="test-header">
                    <h4>{test.name}</h4>
                    <button className="btn-remove" onClick={() => handleRemoveTest(test.key)}>
                      <FiTrash2 />
                    </button>
                  </div>
                  <table className="test-table">
                    <thead>
                      <tr>
                        <th>Parameter</th>
                        <th>Result</th>
                        <th>Unit</th>
                        <th>Normal Range</th>
                      </tr>
                    </thead>
                    <tbody>
                      {test.parameters.map((param, idx) => (
                        <tr key={idx} className={isAbnormal(param.value, param.range) ? 'abnormal' : ''}>
                          <td>{param.name}</td>
                          <td>
                            <input
                              type="text"
                              value={param.value}
                              onChange={(e) => handleValueChange(test.key, idx, e.target.value)}
                              placeholder="Enter value"
                              className={isAbnormal(param.value, param.range) ? 'abnormal-input' : ''}
                            />
                          </td>
                          <td>{param.unit}</td>
                          <td>{param.range}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          )}

          {selectedTests.length === 0 && (
            <div className="no-tests">
              <p>Click "Add Test" to select tests for this report</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="action-bar">
          <button className="btn-secondary" onClick={handleReset}>
            <FiRefreshCw /> Reset
          </button>
          <button 
            className="btn-primary" 
            onClick={handlePrint}
            disabled={!patient.name || selectedTests.length === 0}
          >
            <FiPrinter /> Print Report
          </button>
          <button 
            className="btn-email" 
            onClick={handleSendEmail}
            disabled={loading || !patient.email || !patient.name || selectedTests.length === 0}
          >
            <FiSend /> {loading ? 'Sending...' : 'Send Email'}
          </button>
        </div>
      </div>

      {/* Print Preview - Matching PMD Format */}
      <div className={`print-preview ${showPreview ? 'show' : ''}`} ref={printRef}>
        <div className="report-page">
          {/* Header - Exact PMD Format */}
          <div className="report-header-pmd">
            <div className="header-top">
              <h1 className="lab-name-main">LIFE LINE</h1>
              <h2 className="lab-name-sub">CLINICAL LABORATORY NIGDHU</h2>
              <p className="lab-address-pmd">opp. Shani Dham Mandir</p>
              <p className="lab-contact-pmd">📞 8685075755, 8685075795</p>
            </div>
            <div className="header-tagline">
              <p>FULLY AUTOMATIC COMPUTERIZED LABORATORY</p>
            </div>
          </div>

          <div className="header-divider-pmd"></div>

          {/* Patient Info - PMD Format */}
          <div className="patient-info-pmd">
            <div className="info-grid-pmd">
              <div className="info-left">
                <p><span className="label">Name</span> <span className="colon">:</span> <strong>{patient.name}</strong></p>
                <p><span className="label">Age/Sex</span> <span className="colon">:</span> <strong>{patient.age} / {patient.gender === 'male' ? 'Male' : patient.gender === 'female' ? 'Female' : 'Other'}</strong></p>
                <p><span className="label">Dr. Incharge</span> <span className="colon">:</span> <strong>{patient.referredBy || 'Self'}</strong></p>
                {patient.address && <p><span className="label">Village</span> <span className="colon">:</span> <strong>{patient.address}</strong></p>}
              </div>
              <div className="info-right">
                <p><span className="label">Lab. No.</span> <span className="colon">:</span> <strong>{patient.labNo || '-'}</strong></p>
                <p><span className="label">Date</span> <span className="colon">:</span> <strong>{new Date(patient.reportDate).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}</strong></p>
                <p><span className="label">Sample Date</span> <span className="colon">:</span> <strong>{new Date(patient.sampleDate).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })}</strong></p>
              </div>
            </div>
          </div>

          <div className="section-divider-pmd"></div>

          {/* Test Results - PMD Format */}
          <div className="test-results-pmd">
            {selectedTests.map((test) => (
              <div key={test.key} className="result-section-pmd">
                <h3 className="test-title-pmd">{test.name}</h3>
                
                {/* Special format for Widal Test */}
                {test.key === 'widal' ? (
                  <div className="widal-table-container">
                    <p className="widal-method">by Semi-Quantitative Slide Method</p>
                    <table className="widal-table">
                      <thead>
                        <tr>
                          <th>Antigens</th>
                          <th>1:20</th>
                          <th>1:40</th>
                          <th>1:80</th>
                          <th>1:160</th>
                          <th>1:320</th>
                          <th className="titre-col">Antibody Titre</th>
                        </tr>
                      </thead>
                      <tbody>
                        {test.parameters.map((param, idx) => {
                          const titre = param.value || '-';
                          return (
                            <tr key={idx}>
                              <td className="antigen-name">{param.name.replace('Salmonella ', 'S. ')}</td>
                              <td>{titre === '1:20' || parseInt(titre.split(':')[1]) >= 20 ? '+' : '-'}</td>
                              <td>{parseInt(titre.split(':')[1]) >= 40 ? '+' : '-'}</td>
                              <td>{parseInt(titre.split(':')[1]) >= 80 ? '+' : '-'}</td>
                              <td>{parseInt(titre.split(':')[1]) >= 160 ? '+' : '-'}</td>
                              <td>{parseInt(titre.split(':')[1]) >= 320 ? '+' : '-'}</td>
                              <td className={isAbnormal(param.value, param.range) ? 'abnormal-value' : ''}><strong>{titre}</strong></td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <table className="result-table-pmd">
                    <thead>
                      <tr>
                        <th className="param-col">Test Parameter</th>
                        <th className="result-col">Result</th>
                        <th className="unit-col">Unit</th>
                        <th className="range-col">Normal Range</th>
                      </tr>
                    </thead>
                    <tbody>
                      {test.parameters.map((param, idx) => (
                        <tr key={idx}>
                          <td>{param.name}</td>
                          <td className={isAbnormal(param.value, param.range) ? 'abnormal-value' : ''}>
                            <strong>{param.value || '-'}</strong>
                            {isAbnormal(param.value, param.range) && ' *'}
                          </td>
                          <td>{param.unit}</td>
                          <td>{param.range}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            ))}
          </div>

          {/* Footer - PMD Format with Technician */}
          <div className="report-footer-pmd">
            <div className="footer-left">
              <p className="footer-note-pmd">* Abnormal values are marked</p>
              <p className="performed-at">TEST PERFORMED AT Life Line Clinical Lab Nigdhu</p>
            </div>
            <div className="footer-right">
              <div className="signature-box">
                <p className="tech-name">VIKASH SINGH</p>
                <p className="tech-qual">BSC.MLT</p>
              </div>
            </div>
          </div>
        </div>
        
        <button className="btn-close-preview" onClick={() => setShowPreview(false)}>
          ✕ Close Preview
        </button>
      </div>
    </div>
  );
};

export default LabReport;
