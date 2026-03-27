import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000,
});

// Get all products
export const getProducts = async () => {
  const response = await api.get('/products');
  return response.data;
};

// Get a single product by ID
export const getProductById = async (id) => {
  const response = await api.get(`/products/${id}`);
  return response.data;
};

// Get all category names
export const getCategories = async () => {
  const response = await api.get('/products/categories');
  return response.data;
};
