import axios from 'axios';

const api = axios.create({
  baseURL: '/api/transactions',
});

export const fetchTransactions = (params = {}) => api.get('/', { params });
export const fetchSummary = () => api.get('/summary');
export const createTransaction = (payload) => api.post('/', payload);
export const updateTransaction = (id, payload) => api.put(`/${id}`, payload);
export const deleteTransaction = (id) => api.delete(`/${id}`);