import axios from 'axios';

const rawBase = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '');
const baseURL = rawBase ? `${rawBase}/api/transactions` : '/api/transactions';

const api = axios.create({
  baseURL,
});

export const fetchTransactions = (params = {}) => api.get('/', { params });
export const fetchSummary = () => api.get('/summary');
export const createTransaction = (payload) => api.post('/', payload);
export const updateTransaction = (id, payload) => api.put(`/${id}`, payload);
export const deleteTransaction = (id) => api.delete(`/${id}`);