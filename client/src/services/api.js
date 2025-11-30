// client/src/services/api.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5173/api";


// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  async register(fullName, email, password) {
    return await api.post('/auth/register', { fullName, email, password });
  },
  
  async login(email, password) {
    return await api.post('/auth/login', { email, password });
  },
  
  async logout() {
    return await api.get('/auth/logout');
  },
  
  async me() {
    return await api.get('/auth/me');
  },
  
  async updateProfile(data) {
    return await api.put('/auth/updatedetails', data);
  },
  
  async updatePassword(data) {
    return await api.put('/auth/updatepassword', data);
  }
};

// Projects API
export const projectsAPI = {
  async getAll(params = {}) {
    return await api.get('/projects', { params });
  },
  
  async getFeatured() {
    return await api.get('/projects/featured');
  },
  
  async getBySlug(slug) {
    return await api.get(`/projects/${slug}`);
  },
  
  async getByCategory(category) {
    return await api.get(`/projects/category/${category}`);
  },
  
  async search(q) {
    return await api.get('/projects/search', { params: { q } });
  },
  
  async create(data) {
    return await api.post('/projects', data);
  },
  
  async update(slug, data) {
    return await api.put(`/projects/${slug}`, data);
  },
  
  async delete(slug) {
    return await api.delete(`/projects/${slug}`);
  }
};

// Purchases API
export const purchasesAPI = {
  async getUserPurchases() {
    return await api.get('/purchases');
  },
  
  async create(projectId) {
    return await api.post('/purchases', { projectId });
  },
  
  async download(purchaseId) {
    return await api.get(`/purchases/download/${purchaseId}`);
  },
  
  async verifyLicense(licenseKey) {
    return await api.get(`/purchases/verify/${licenseKey}`);
  }
};

// Client Requests API
export const clientRequestsAPI = {
  async create(data) {
    return await api.post('/requests', data);
  },
  
  async getAll() {
    return await api.get('/requests');
  },
  
  async getById(id) {
    return await api.get(`/requests/${id}`);
  },
  
  async update(id, data) {
    return await api.put(`/requests/${id}`, data);
  },
  
  async delete(id) {
    return await api.delete(`/requests/${id}`);
  },
  
  async assign(id, userId) {
    return await api.put(`/requests/${id}/assign`, { userId });
  },
  
  async addMessage(id, message) {
    return await api.post(`/requests/${id}/message`, { message });
  },
  
  async getUserRequests() {
    return await api.get('/requests/user');
  }
};

// Users API
export const usersAPI = {
  async getAll() {
    return await api.get('/users');
  },
  
  async getById(id) {
    return await api.get(`/users/${id}`);
  },
  
  async update(id, data) {
    return await api.put(`/users/${id}`, data);
  },
  
  async delete(id) {
    return await api.delete(`/users/${id}`);
  },
  
  async toggleActive(id) {
    return await api.put(`/users/${id}/toggle-active`);
  }
};

export default api;