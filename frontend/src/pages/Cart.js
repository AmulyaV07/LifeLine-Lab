import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { FiTrash2, FiShoppingBag, FiArrowLeft, FiClock } from 'react-icons/fi';
import { FaFlask } from 'react-icons/fa';
import { removeFromCart, clearCart } from '../store/slices/cartSlice';
import './Cart.css';

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, total } = useSelector((state) => state.cart);
  const { isAuthenticated } = useSelector((state) => state.auth);

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
      return;
    }
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <FiShoppingBag />
            <h2>Your Cart is Empty</h2>
            <p>Browse our tests and add them to your cart</p>
            <Link to="/tests" className="btn btn-primary">
              Browse Tests
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <Link to="/tests" className="back-link">
            <FiArrowLeft /> Continue Shopping
          </Link>
          <h1>Your Cart ({items.length} Tests)</h1>
        </div>

        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item, index) => (
              <motion.div
                key={item._id}
                className="cart-item"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="cart-item-icon">
                  <FaFlask />
                </div>
                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <div className="cart-item-meta">
                    <span><FaFlask /> {item.sampleType}</span>
                    <span><FiClock /> {item.reportTime}</span>
                  </div>
                </div>
                <div className="cart-item-price">
                  {item.discountPrice ? (
                    <>
                      <span className="price-old">₹{item.price}</span>
                      <span className="price-new">₹{item.discountPrice}</span>
                    </>
                  ) : (
                    <span className="price-new">₹{item.price}</span>
                  )}
                </div>
                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item._id)}
                >
                  <FiTrash2 />
                </button>
              </motion.div>
            ))}

            <button
              className="clear-cart-btn"
              onClick={() => dispatch(clearCart())}
            >
              <FiTrash2 /> Clear Cart
            </button>
          </div>

          <div className="cart-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal ({items.length} tests)</span>
              <span>₹{total}</span>
            </div>
            <div className="summary-row">
              <span>Home Collection</span>
              <span className="free">FREE</span>
            </div>
            <div className="summary-row">
              <span>Discount</span>
              <span>-₹0</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
            <button className="btn btn-primary btn-lg" onClick={handleCheckout}>
              Proceed to Book
            </button>
            <p className="summary-note">
              Free home sample collection available
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
