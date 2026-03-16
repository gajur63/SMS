import axiosInstance from './axios';

/**
 * Login API call
 * @param {string} email 
 * @param {string} password 
 * @returns {Promise}
 */
export const loginUser = async (email, password) => {
  try {
    const response = await axiosInstance.post('/api/login', {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Register API call
 * @param {Object} userData 
 * @returns {Promise}
 */
export const registerUser = async (userData) => {
  try {
    const response = await axiosInstance.post('/api/register', userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Logout API call
 * @returns {Promise}
 */
export const logoutUser = async () => {
  try {
    const response = await axiosInstance.post('/api/logout');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get current user
 * @returns {Promise}
 */
export const getCurrentUser = async () => {
  try {
    const response = await axiosInstance.get('/api/user');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get all users
 * @returns {Promise}
 */
export const getAllUsers = async () => {
  try {
    const response = await axiosInstance.get('/api/users');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get user by ID
 * @param {number} userId
 * @returns {Promise}
 */
export const getUserById = async (userId) => {
  try {
    const response = await axiosInstance.get(`/api/users/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export default {
  loginUser,
  registerUser,
  logoutUser,
  getCurrentUser,
  getAllUsers,
  getUserById,
};
