import axiosInstance from './axios';

/**
 * Get all assignments for the user
 * @returns {Promise}
 */
export const getAssignments = async () => {
  try {
    const response = await axiosInstance.get('/api/assignments');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get assignment by ID
 * @param {number} assignmentId
 * @returns {Promise}
 */
export const getAssignmentById = async (assignmentId) => {
  try {
    const response = await axiosInstance.get(`/api/assignments/${assignmentId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Create new assignment (Teacher only)
 * @param {Object} assignmentData
 * @returns {Promise}
 */
export const createAssignment = async (assignmentData) => {
  try {
    const response = await axiosInstance.post('/api/assignments', assignmentData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Update assignment (Teacher only)
 * @param {number} assignmentId
 * @param {Object} assignmentData
 * @returns {Promise}
 */
export const updateAssignment = async (assignmentId, assignmentData) => {
  try {
    const response = await axiosInstance.put(`/api/assignments/${assignmentId}`, assignmentData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Delete assignment (Teacher only)
 * @param {number} assignmentId
 * @returns {Promise}
 */
export const deleteAssignment = async (assignmentId) => {
  try {
    const response = await axiosInstance.delete(`/api/assignments/${assignmentId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Submit assignment (Student)
 * @param {number} assignmentId
 * @param {FormData} formData - Must contain 'file' and optionally 'notes'
 * @returns {Promise}
 */
export const submitAssignment = async (assignmentId, formData) => {
  try {
    const response = await axiosInstance.post(
      `/api/assignments/${assignmentId}/submit`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get submissions for assignment (Teacher)
 * @param {number} assignmentId
 * @returns {Promise}
 */
export const getSubmissions = async (assignmentId) => {
  try {
    const response = await axiosInstance.get(`/api/assignments/${assignmentId}/submissions`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Grade submission (Teacher)
 * @param {number} submissionId
 * @param {Object} gradeData - Contains 'marks' and 'feedback'
 * @returns {Promise}
 */
export const gradeSubmission = async (submissionId, gradeData) => {
  try {
    const response = await axiosInstance.post(
      `/api/submissions/${submissionId}/grade`,
      gradeData
    );
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

export default {
  getAssignments,
  getAssignmentById,
  createAssignment,
  updateAssignment,
  deleteAssignment,
  submitAssignment,
  getSubmissions,
  gradeSubmission,
};
