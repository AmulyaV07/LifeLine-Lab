import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { FiUser, FiCalendar, FiCreditCard, FiCheck, FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { clearCart } from '../store/slices/cartSlice';
import api from '../services/api';
import toast from 'react-hot-toast';
import './Checkout.css';

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [patientInfo, setPatientInfo] = useState({
    name: user?.name || '',
    age: '',
    gender: 'male',
    phone: user?.phone || '',
    email: user?.email || '',
    address: ''
  });

  const [appointment, setAppointment] = useState({
    date: '',
    time: '09:00 AM - 10:00 AM',
    collectionType: 'home'
  });

  const [payment, setPayment] = useState({
    method: 'cash'
  });

  const timeSlots = [
    '07:00 AM - 08:00 AM',
    '08:00 AM - 09:00 AM',
    '09:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '11:00 AM - 12:00 PM',
    '02:00 PM - 03:00 PM',
    '03:00 PM - 04:00 PM',
    '04:00 PM - 05:00 PM',
  ];

  const handlePatientChange = (e) => {
    setPatientInfo({ ...patientInfo, [e.target.name]: e.target.value });
  };

  const handleAppointmentChange = (e) => {
    setAppointment({ ...appointment, [e.target.name]: e.target.value });
  };

  const validateStep = () => {
    if (step === 1) {
      if (!patientInfo.name || !patientInfo.age || !patientInfo.phone || !patientInfo.email || !patientInfo.address) {
        toast.error('Please fill all required fields');
        return false;
      }
    }
    if (step === 2) {
      if (!appointment.date) {
        toast.error('Please select appointment date');
        return false;
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const bookingData = {
        patient: patientInfo,
        tests: items.map(item => ({
          test: item._id,
          name: item.name,
          price: item.discountPrice || item.price
        })),
        appointmentDate: appointment.date,
        appointmentTime: appointment.time,
        collectionType: appointment.collectionType,
        paymentMethod: payment.method,
        subtotal: total,
        discount: 0,
        total: total
      };

      const response = await api.post('/bookings', bookingData);
      dispatch(clearCart());
      toast.success('Booking successful!');
      navigate(`/booking-success/${response.data.booking._id}`);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setLoading(false);
    }
  };

  // Get minimum date (today)
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <Link to="/cart" className="back-link">
          <FiArrowLeft /> Back to Cart
        </Link>

        <div className="checkout-layout">
          <div className="checkout-main">
            {/* Progress Steps */}
            <div className="checkout-steps">
              <div className={`step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
                <div className="step-icon">{step > 1 ? <FiCheck /> : <FiUser />}</div>
                <span>Patient Info</span>
              </div>
              <div className="step-line"></div>
              <div className={`step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
                <div className="step-icon">{step > 2 ? <FiCheck /> : <FiCalendar />}</div>
                <span>Schedule</span>
              </div>
              <div className="step-line"></div>
              <div className={`step ${step >= 3 ? 'active' : ''}`}>
                <div className="step-icon"><FiCreditCard /></div>
                <span>Payment</span>
              </div>
            </div>

            {/* Step 1: Patient Info */}
            {step === 1 && (
              <motion.div 
                className="checkout-step-content"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2>Patient Information</h2>
                <p>Please provide the patient details for sample collection</p>

                <div className="form-grid">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      value={patientInfo.name}
                      onChange={handlePatientChange}
                      placeholder="Enter full name"
                    />
                  </div>
                  <div className="form-group">
                    <label>Age *</label>
                    <input
                      type="number"
                      name="age"
                      className="form-control"
                      value={patientInfo.age}
                      onChange={handlePatientChange}
                      placeholder="Enter age"
                    />
                  </div>
                  <div className="form-group">
                    <label>Gender *</label>
                    <select
                      name="gender"
                      className="form-control"
                      value={patientInfo.gender}
                      onChange={handlePatientChange}
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      value={patientInfo.phone}
                      onChange={handlePatientChange}
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      value={patientInfo.email}
                      onChange={handlePatientChange}
                      placeholder="Enter email address"
                    />
                  </div>
                  <div className="form-group full-width">
                    <label>Address *</label>
                    <textarea
                      name="address"
                      className="form-control"
                      rows="3"
                      value={patientInfo.address}
                      onChange={handlePatientChange}
                      placeholder="Enter complete address for sample collection"
                    />
                  </div>
                </div>

                <div className="step-buttons">
                  <div></div>
                  <button className="btn btn-primary" onClick={nextStep}>
                    Continue <FiArrowRight />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Schedule */}
            {step === 2 && (
              <motion.div 
                className="checkout-step-content"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2>Schedule Appointment</h2>
                <p>Select your preferred date and time slot</p>

                <div className="form-group">
                  <label>Appointment Date *</label>
                  <input
                    type="date"
                    name="date"
                    className="form-control"
                    value={appointment.date}
                    onChange={handleAppointmentChange}
                    min={getMinDate()}
                  />
                </div>

                <div className="form-group">
                  <label>Time Slot *</label>
                  <div className="time-slots">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        className={`time-slot ${appointment.time === slot ? 'active' : ''}`}
                        onClick={() => setAppointment({ ...appointment, time: slot })}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label>Collection Type</label>
                  <div className="collection-options">
                    <label className={`collection-option ${appointment.collectionType === 'home' ? 'active' : ''}`}>
                      <input
                        type="radio"
                        name="collectionType"
                        value="home"
                        checked={appointment.collectionType === 'home'}
                        onChange={handleAppointmentChange}
                      />
                      <div className="option-content">
                        <h4>🏠 Home Collection</h4>
                        <p>We'll collect sample from your address</p>
                        <span className="free-badge">FREE</span>
                      </div>
                    </label>
                    <label className={`collection-option ${appointment.collectionType === 'lab' ? 'active' : ''}`}>
                      <input
                        type="radio"
                        name="collectionType"
                        value="lab"
                        checked={appointment.collectionType === 'lab'}
                        onChange={handleAppointmentChange}
                      />
                      <div className="option-content">
                        <h4>🏥 Visit Lab</h4>
                        <p>Visit our lab for sample collection</p>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="step-buttons">
                  <button className="btn btn-secondary" onClick={prevStep}>
                    <FiArrowLeft /> Back
                  </button>
                  <button className="btn btn-primary" onClick={nextStep}>
                    Continue <FiArrowRight />
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <motion.div 
                className="checkout-step-content"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h2>Payment Method</h2>
                <p>Select how you'd like to pay</p>

                <div className="payment-options">
                  {[
                    { id: 'cash', name: 'Cash on Collection', icon: '💵' },
                    { id: 'upi', name: 'UPI Payment', icon: '📱' },
                    { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
                    { id: 'online', name: 'Net Banking', icon: '🏦' },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`payment-option ${payment.method === method.id ? 'active' : ''}`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method.id}
                        checked={payment.method === method.id}
                        onChange={(e) => setPayment({ method: e.target.value })}
                      />
                      <span className="payment-icon">{method.icon}</span>
                      <span className="payment-name">{method.name}</span>
                    </label>
                  ))}
                </div>

                <div className="step-buttons">
                  <button className="btn btn-secondary" onClick={prevStep}>
                    <FiArrowLeft /> Back
                  </button>
                  <button 
                    className="btn btn-primary" 
                    onClick={handleSubmit}
                    disabled={loading}
                  >
                    {loading ? 'Processing...' : 'Confirm Booking'}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h3>Order Summary</h3>
            <div className="summary-tests">
              {items.map((item) => (
                <div key={item._id} className="summary-test">
                  <span>{item.name}</span>
                  <span>₹{item.discountPrice || item.price}</span>
                </div>
              ))}
            </div>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{total}</span>
            </div>
            <div className="summary-row">
              <span>Home Collection</span>
              <span className="free">FREE</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
