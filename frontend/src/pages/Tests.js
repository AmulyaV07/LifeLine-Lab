import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter, FiClock, FiX } from 'react-icons/fi';
import { FaFlask } from 'react-icons/fa';
import { fetchTests, fetchCategories } from '../store/slices/testSlice';
import { addToCart } from '../store/slices/cartSlice';
import toast from 'react-hot-toast';
import './Tests.css';

const Tests = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { tests, categories, loading } = useSelector((state) => state.tests);
  const { items: cartItems } = useSelector((state) => state.cart);
  
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'all');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const params = {};
    if (activeCategory && activeCategory !== 'all') {
      params.category = activeCategory;
    }
    if (search) {
      params.search = search;
    }
    dispatch(fetchTests(params));
  }, [dispatch, activeCategory, search]);

  const handleCategoryChange = (categoryId) => {
    setActiveCategory(categoryId);
    if (categoryId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', categoryId);
    }
    setSearchParams(searchParams);
  };

  const handleAddToCart = (test) => {
    if (cartItems.find(item => item._id === test._id)) {
      toast.error('Test already in cart');
      return;
    }
    dispatch(addToCart(test));
    toast.success('Added to cart');
  };

  const isInCart = (testId) => cartItems.some(item => item._id === testId);

  return (
    <div className="tests-page">
      <div className="tests-header">
        <div className="container">
          <h1>Lab Tests & Packages</h1>
          <p>Browse our comprehensive range of diagnostic tests</p>
        </div>
      </div>

      <div className="container">
        <div className="tests-layout">
          {/* Sidebar Filters */}
          <aside className={`tests-sidebar ${showFilters ? 'active' : ''}`}>
            <div className="sidebar-header">
              <h3>Categories</h3>
              <button className="close-filters" onClick={() => setShowFilters(false)}>
                <FiX />
              </button>
            </div>
            <div className="category-list">
              <button
                className={`category-btn ${activeCategory === 'all' ? 'active' : ''}`}
                onClick={() => handleCategoryChange('all')}
              >
                All Tests
                <span>{tests.length}</span>
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`category-btn ${activeCategory === category.id ? 'active' : ''}`}
                  onClick={() => handleCategoryChange(category.id)}
                >
                  {category.name}
                  <span>{category.count}</span>
                </button>
              ))}
            </div>
          </aside>

          {/* Main Content */}
          <main className="tests-main">
            {/* Search Bar */}
            <div className="tests-toolbar">
              <div className="search-box">
                <FiSearch />
                <input
                  type="text"
                  placeholder="Search tests..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <button className="filter-toggle" onClick={() => setShowFilters(true)}>
                <FiFilter /> Filters
              </button>
            </div>

            {/* Results Info */}
            <div className="results-info">
              <p>Showing <strong>{tests.length}</strong> tests</p>
            </div>

            {/* Tests Grid */}
            {loading ? (
              <div className="loading-container">
                <div className="spinner"></div>
              </div>
            ) : tests.length === 0 ? (
              <div className="no-results">
                <FaFlask />
                <h3>No Tests Found</h3>
                <p>Try adjusting your search or filters</p>
              </div>
            ) : (
              <div className="tests-list-grid">
                {tests.map((test, index) => (
                  <motion.div
                    key={test._id}
                    className="test-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <div className="test-card-header">
                      <span className="test-category">{test.category}</span>
                      {test.isPopular && <span className="popular-badge">Popular</span>}
                    </div>
                    <h3>{test.name}</h3>
                    {test.description && <p className="test-desc">{test.description}</p>}
                    <div className="test-info">
                      <span><FaFlask /> {test.sampleType}</span>
                      <span><FiClock /> {test.reportTime}</span>
                    </div>
                    {test.fastingRequired && (
                      <span className="fasting-badge">Fasting Required</span>
                    )}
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
                        className={`btn ${isInCart(test._id) ? 'btn-secondary' : 'btn-primary'} btn-sm`}
                        onClick={() => handleAddToCart(test)}
                        disabled={isInCart(test._id)}
                      >
                        {isInCart(test._id) ? 'In Cart' : 'Add to Cart'}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Tests;
