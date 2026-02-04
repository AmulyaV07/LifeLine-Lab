import { createSlice } from '@reduxjs/toolkit';

// Get cart from localStorage
const savedCart = JSON.parse(localStorage.getItem('cart')) || [];

const initialState = {
  items: savedCart,
  total: savedCart.reduce((sum, item) => sum + (item.discountPrice || item.price), 0),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const exists = state.items.find(item => item._id === action.payload._id);
      if (!exists) {
        state.items.push(action.payload);
        state.total += action.payload.discountPrice || action.payload.price;
        localStorage.setItem('cart', JSON.stringify(state.items));
      }
    },
    removeFromCart: (state, action) => {
      const item = state.items.find(item => item._id === action.payload);
      if (item) {
        state.total -= item.discountPrice || item.price;
        state.items = state.items.filter(item => item._id !== action.payload);
        localStorage.setItem('cart', JSON.stringify(state.items));
      }
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
      localStorage.removeItem('cart');
    },
  },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
