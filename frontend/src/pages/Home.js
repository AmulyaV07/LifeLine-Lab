import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheckCircle, FiHome, FiClock, FiShield, FiAward } from 'react-icons/fi';
import { FaFlask, FaUserMd, FaAmbulance, FaHeartbeat } from 'react-icons/fa';
import { fetchTests, fetchCategories } from '../store/slices/testSlice';
import { addToCart } from '../store/slices/cartSlice';
import toast from 'react-hot-toast';
import './Home.css';

const Home = () => {
  const dispatch = useDispatch();
  const { tests, categories } = useSelector((state) => state.tests);
  const { items: cartItems } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchTests({ popular: true }));
    dispatch(fetchCategories());
  }, [dispatch]);

  const popularTests = tests.slice(0, 6);
  const topCategories = categories.filter(c => c.count > 0).slice(0, 8);

  const handleAddToCart = (test) => {
    if (cartItems.find(item => item._id === test._id)) {
      toast.error('Test already in cart');
      return;
    }
    dispatch(addToCart(test));
    toast.success('Added to cart');
  };

  const features = [
    { icon: <FiHome />, title: 'Home Collection', desc: 'Free sample collection from your doorstep' },
    { icon: <FiClock />, title: 'Quick Reports', desc: 'Get your reports within 24-48 hours' },
    { icon: <FiShield />, title: 'NABL Accredited', desc: '100% accurate and reliable results' },
    { icon: <FiAward />, title: 'Best Prices', desc: 'Affordable rates with no hidden charges' },
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '100+', label: 'Lab Tests' },
    { number: '15+', label: 'Years Experience' },
    { number: '24/7', label: 'Support' },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <motion.div 
            className="hero-content"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="hero-badge">🧬 Trusted Diagnostics</span>
            <h1>Your Health Is Our <span>Priority</span></h1>
            <p>Book lab tests online with Life Line Lab. Get accurate results, home sample collection, and digital reports delivered to your email.</p>
            <div className="hero-buttons">
              <Link to="/tests" className="btn btn-primary btn-lg">
                <FaFlask /> Book a Test
              </Link>
              <Link to="/tests?category=package" className="btn btn-secondary btn-lg">
                View Packages <FiArrowRight />
              </Link>
            </div>
            <div className="hero-features">
              <div className="hero-feature">
                <FiCheckCircle /> Free Home Collection
              </div>
              <div className="hero-feature">
                <FiCheckCircle /> Reports in 24 Hours
              </div>
              <div className="hero-feature">
                <FiCheckCircle /> NABL Certified
              </div>
            </div>
          </motion.div>
          <motion.div 
            className="hero-image"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="hero-img-wrapper">
              <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600" alt="Lab Testing" />
              <div className="floating-card card-1">
                <FaUserMd />
                <div>
                  <h4>Expert Team</h4>
                  <p>Qualified professionals</p>
                </div>
              </div>
              <div className="floating-card card-2">
                <FaAmbulance />
                <div>
                  <h4>Home Collection</h4>
                  <p>At your doorstep</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div 
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                className="stat-item"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h2>{stat.number}</h2>
                <p>{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Tests */}
      <section className="tests-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Popular Lab Tests</h2>
              <p>Book from our most frequently booked tests</p>
            </div>
            <Link to="/tests" className="btn btn-secondary">
              View All Tests <FiArrowRight />
            </Link>
          </div>

          <div className="tests-grid">
            {popularTests.map((test, index) => (
              <motion.div 
                key={test._id}
                className="test-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="test-card-header">
                  <span className="test-category">{test.category}</span>
                  {test.isPopular && <span className="popular-badge">Popular</span>}
                </div>
                <h3>{test.name}</h3>
                <div className="test-info">
                  <span><FaFlask /> {test.sampleType}</span>
                  <span><FiClock /> {test.reportTime}</span>
                </div>
                <div className="test-card-footer">
                  <div className="test-price">
                    {test.discountPrice ? (
                      <>
                        <span className="price-old">₹{test.price}</span>
                        <span className="price-new">₹{test.discountPrice}</span>
                      </>
                    ) : (
                      <span className="price-new">₹{test.price}</span>
                    )}
                  </div>
                  <button 
                    className="btn btn-primary btn-sm"
                    onClick={() => handleAddToCart(test)}
                  >
                    Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <div className="section-header center">
            <h2>Browse by Category</h2>
            <p>Find tests organized by health categories</p>
          </div>

          <div className="categories-grid">
            {topCategories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <Link to={`/tests?category=${category.id}`} className="category-card">
                  <div className="category-icon">
                    <FaHeartbeat />
                  </div>
                  <h4>{category.name}</h4>
                  <span>{category.count} Tests</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header center">
            <h2>How It Works</h2>
            <p>Book your lab test in 4 easy steps</p>
          </div>

          <div className="steps-grid">
            {[
              { num: '01', title: 'Choose Tests', desc: 'Browse and select tests from our catalog' },
              { num: '02', title: 'Book Appointment', desc: 'Select date, time and collection type' },
              { num: '03', title: 'Sample Collection', desc: 'We collect sample at home or visit lab' },
              { num: '04', title: 'Get Reports', desc: 'Download reports online or via email' },
            ].map((step, index) => (
              <motion.div 
                key={index}
                className="step-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <span className="step-number">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Book Your Test?</h2>
            <p>Get accurate results with our NABL certified lab. Book now and enjoy free home collection!</p>
            <Link to="/tests" className="btn btn-primary btn-lg">
              Book Now <FiArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
