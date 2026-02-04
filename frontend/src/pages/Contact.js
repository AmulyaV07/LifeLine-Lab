import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend, FiMessageCircle } from 'react-icons/fi';
import { FaWhatsapp, FaFacebookF } from 'react-icons/fa';
import api from '../services/api';
import toast from 'react-hot-toast';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post('/contact', formData);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We're here to help with any questions about our services</p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="contact-content">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <motion.div 
              className="contact-info"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>Get in Touch</h2>
              <p>Have questions about our lab tests or need assistance with your booking? Reach out to us!</p>

              <div className="info-list">
                <div className="info-item">
                  <div className="info-icon">
                    <FiPhone />
                  </div>
                  <div>
                    <h4>Phone</h4>
                    <p><a href="tel:+918685075755">+91 8685075755</a></p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">
                    <FiMail />
                  </div>
                  <div>
                    <h4>Email</h4>
                    <p><a href="mailto:lifeline0795@gmail.com">lifeline0795@gmail.com</a></p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">
                    <FiMapPin />
                  </div>
                  <div>
                    <h4>Address</h4>
                    <p>123 Healthcare Avenue,<br />Medical District, City - 400001</p>
                  </div>
                </div>
                <div className="info-item">
                  <div className="info-icon">
                    <FiClock />
                  </div>
                  <div>
                    <h4>Working Hours</h4>
                    <p>Mon - Sat: 7:00 AM - 8:00 PM</p>
                    <p>Sunday: 8:00 AM - 2:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="social-links">
                <h4>Follow Us</h4>
                <div className="social-icons">
                  <a href="https://wa.me/918685075755" target="_blank" rel="noopener noreferrer" className="social-icon whatsapp"><FaWhatsapp /></a>
                  <a href="https://www.facebook.com/profile.php?id=61564140561423" target="_blank" rel="noopener noreferrer" className="social-icon facebook"><FaFacebookF /></a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div 
              className="contact-form-card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2><FiMessageCircle /> Send us a Message</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-control"
                      placeholder="Enter phone number"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter email address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Subject *</label>
                  <select
                    name="subject"
                    className="form-control"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="booking">Booking Inquiry</option>
                    <option value="report">Report Related</option>
                    <option value="pricing">Pricing Information</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    className="form-control"
                    rows="5"
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  className="btn btn-primary btn-lg"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : <><FiSend /> Send Message</>}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="contact-map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.0!2d72.8!3d19.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Life Line Lab Location"
        ></iframe>
      </section>

      {/* FAQ Section */}
      <section className="contact-faq">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-grid">
            {[
              { q: 'How can I book a test?', a: 'You can book a test online through our website, call us, or WhatsApp us. We also offer walk-in services at our lab.' },
              { q: 'Do you offer home collection?', a: 'Yes, we offer FREE home sample collection across the city. You can select home collection option while booking.' },
              { q: 'How long does it take to get results?', a: 'Most routine tests are delivered within 24 hours. Some specialized tests may take 48-72 hours.' },
              { q: 'Are reports available online?', a: 'Yes, all reports are available on your dashboard and can be downloaded as PDF. You also receive reports via email.' },
            ].map((faq, index) => (
              <div key={index} className="faq-card">
                <h4>{faq.q}</h4>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
