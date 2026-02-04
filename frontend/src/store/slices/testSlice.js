import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState = {
  tests: [],
  categories: [],
  packages: [],
  loading: false,
  error: null,
};

// Fetch all tests
export const fetchTests = createAsyncThunk(
  'tests/fetchTests',
  async (params = {}, { rejectWithValue }) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const response = await api.get(`/tests?${queryString}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch tests');
    }
  }
);

// Fetch categories
export const fetchCategories = createAsyncThunk(
  'tests/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/tests/categories');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch categories');
    }
  }
);

// Fetch packages
export const fetchPackages = createAsyncThunk(
  'tests/fetchPackages',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/tests/packages');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch packages');
    }
  }
);

const testSlice = createSlice({
  name: 'tests',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch tests
      .addCase(fetchTests.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTests.fulfilled, (state, action) => {
        state.loading = false;
        state.tests = action.payload.tests;
      })
      .addCase(fetchTests.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch categories
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload.categories;
      })
      // Fetch packages
      .addCase(fetchPackages.fulfilled, (state, action) => {
        state.packages = action.payload.packages;
      });
  },
});

export default testSlice.reducer;
