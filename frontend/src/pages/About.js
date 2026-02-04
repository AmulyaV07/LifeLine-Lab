import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiUsers, FiAward, FiCheckCircle, FiClock, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <motion.div 
            className="about-hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1>About Life Line Lab</h1>
            <p>Your trusted partner in diagnostic healthcare since 2010</p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story">
        <div className="container">
          <div className="story-grid">
            <div className="story-content">
              <span className="section-label">Our Story</span>
              <h2>Delivering Excellence in Diagnostic Care</h2>
              <p>
                Life Line Lab was founded with a vision to make quality diagnostic services 
                accessible to everyone. What started as a small pathology lab has grown into 
                a trusted name in healthcare diagnostics.
              </p>
              <p>
                Our state-of-the-art facility is equipped with the latest technology and 
                staffed by experienced professionals who are dedicated to providing accurate 
                results and exceptional patient care.
              </p>
              <p>
                We believe that timely and accurate diagnostics are the foundation of 
                effective healthcare. That's why we maintain the highest standards of 
                quality and ensure quick turnaround times for all our tests.
              </p>
            </div>
            <div className="story-image">
              <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600" alt="Lab" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="about-stats">
        <div className="container">
          <div className="stats-grid">
            {[
              { icon: <FiUsers />, value: '50,000+', label: 'Happy Patients' },
              { icon: <FiAward />, value: '15+', label: 'Years Experience' },
              { icon: <FiCheckCircle />, value: '100+', label: 'Lab Tests' },
              { icon: <FiClock />, value: '24hrs', label: 'Report Delivery' },
            ].map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="stat-icon">{stat.icon}</div>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="about-values">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Values</span>
            <h2>What We Stand For</h2>
          </div>
          <div className="values-grid">
            {[
              { 
                title: 'Accuracy', 
                desc: 'We maintain highest standards of precision in all our tests using advanced equipment and protocols.',
                icon: '🎯'
              },
              { 
                title: 'Compassion', 
                desc: 'We treat every patient with empathy and understanding, making the testing process comfortable.',
                icon: '💙'
              },
              { 
                title: 'Integrity', 
                desc: 'We operate with complete transparency and honesty in all our dealings with patients.',
                icon: '⚖️'
              },
              { 
                title: 'Innovation', 
                desc: 'We continuously upgrade our technology and processes to provide the best diagnostic services.',
                icon: '💡'
              },
            ].map((value, index) => (
              <motion.div 
                key={index}
                className="value-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="value-icon">{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Our Team</span>
            <h2>Meet Our Experts</h2>
          </div>
          <div className="team-grid">
            {[
              { name: 'Dr. Rajesh Kumar', role: 'Chief Pathologist', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
              { name: 'Dr. Priya Sharma', role: 'Senior Biochemist', image: 'https://randomuser.me/api/portraits/women/44.jpg' },
              { name: 'Dr. Amit Patel', role: 'Microbiologist', image: 'https://randomuser.me/api/portraits/men/68.jpg' },
              { name: 'Dr. Neha Gupta', role: 'Hematologist', image: 'https://randomuser.me/api/portraits/women/65.jpg' },
            ].map((member, index) => (
              <motion.div 
                key={index}
                className="team-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <img src={member.image} alt={member.name} />
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Book Your Test?</h2>
            <p>Experience the difference of quality diagnostics with free home collection</p>
            <Link to="/tests" className="btn btn-white btn-lg">
              Browse Tests
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
