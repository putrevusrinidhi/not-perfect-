import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5002/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const portfolioAPI = {
  // Get all portfolio items
  getAllItems: async () => {
    try {
      const response = await api.get('/portfolio');
      return response.data.data || []; // Backend returns { success: true, data: [...] }
    } catch (error) {
      console.error('Error fetching portfolio items:', error);
      throw error;
    }
  },

  // Add new portfolio item
  addItem: async (itemData) => {
    try {
      const response = await api.post('/portfolio', itemData);
      return response.data;
    } catch (error) {
      console.error('Error adding portfolio item:', error);
      throw error;
    }
  },

  // Update portfolio item
  updateItem: async (id, updateData) => {
    try {
      const response = await api.put(`/portfolio/${id}`, updateData);
      return response.data.data; // Extract data from success response
    } catch (error) {
      console.error('Error updating portfolio item:', error);
      throw error;
    }
  },

  // Delete portfolio item
  deleteItem: async (id) => {
    try {
      const response = await api.delete(`/portfolio/${id}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting portfolio item:', error);
      throw error;
    }
  },

  // Get portfolio summary/stats
  getStats: async () => {
    try {
      const response = await api.get('/portfolio/stats');
      return response.data;
    } catch (error) {
      console.error('Error fetching portfolio stats:', error);
      throw error;
    }
  }
};

export default api;
