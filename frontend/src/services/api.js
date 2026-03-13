import axios from 'axios';

// API base URL from environment
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// IP Records API
export const ipAPI = {
  // Get all IP records
  getAll: async () => {
    const response = await api.get('/ip');
    return response.data;
  },

  // Get IP statistics
  getStats: async () => {
    const response = await api.get('/ip/stats');
    return response.data;
  },

  // Create new IP record
  create: async (data) => {
    const response = await api.post('/ip', data);
    return response.data;
  },

  // Update IP record
  update: async (id, data) => {
    const response = await api.put(`/ip/${id}`, data);
    return response.data;
  },

  // Delete IP record
  delete: async (id) => {
    const response = await api.delete(`/ip/${id}`);
    return response.data;
  },

  // Toggle IP status
  toggleStatus: async (id, status) => {
    const response = await api.patch(`/ip/${id}/toggle`, { status });
    return response.data;
  },

  // Initialize subnet
  initializeSubnet: async (prefix, startIp, endIp) => {
    const response = await api.post('/ip/initialize-subnet', { prefix, startIp, endIp });
    return response.data;
  },

  // Bulk update status
  bulkUpdate: async (updates) => {
    const response = await api.post('/ip/bulk-update', { updates });
    return response.data;
  },

  // Search IP records
  search: async (query, filters) => {
    const params = new URLSearchParams();
    if (query) params.append('search', query);
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        params.append(key, value);
      }
    });

    const response = await api.get(`/ip?${params}`);
    return response.data;
  },
};

// Subnets API
export const subnetAPI = {
  // Get all subnets
  getAll: async () => {
    const response = await api.get('/subnets');
    return response.data;
  },

  // Create new subnet
  create: async (data) => {
    const response = await api.post('/subnets', data);
    return response.data;
  },

  // Update subnet
  update: async (id, data) => {
    const response = await api.put(`/subnets/${id}`, data);
    return response.data;
  },

  // Delete subnet
  delete: async (id) => {
    const response = await api.delete(`/subnets/${id}`);
    return response.data;
  },

  // Initialize subnet with IPs
  initialize: async (id, startIp, endIp) => {
    const response = await api.post(`/subnets/${id}/initialize`, { startIp, endIp });
    return response.data;
  },
};

// Health check
export const healthAPI = {
  check: async () => {
    const response = await api.get('/health');
    return response.data;
  },
};

export default api;
