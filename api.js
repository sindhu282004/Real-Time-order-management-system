import axios from 'axios';

const API_BASE = 'http://localhost:8080/orders';

export const fetchOrders = () => axios.get(API_BASE);
export const getOrder = (id) => axios.get(`${API_BASE}/${id}`);
export const createOrder = (data) =>
  axios.post(API_BASE, data, {
    headers: { 'Content-Type': 'multipart/form-data' }
  });
