import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (name, email, password, role) =>
    api.post('/auth/register', { name, email, password, role }),
  
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
};

export const ticketAPI = {
  createTicket: (title, description, priority) =>
    api.post('/tickets', { title, description, priority }),
  
  getTickets: () =>
    api.get('/tickets'),
  
  updateTicket: (ticketId, title, description, priority) =>
    api.put(`/tickets/${ticketId}`, { title, description, priority }),
  
  updateStatus: (ticketId, status) =>
    api.patch(`/tickets/${ticketId}/status`, { status }),
  
  deleteTicket: (ticketId) =>
    api.delete(`/tickets/${ticketId}`),
};

export default api;
