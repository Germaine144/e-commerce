import axios from 'axios';

const API_BASE_URL = 'https://dummyjson.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  token: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

// Products API
export const getProducts = async (params?: {
  limit?: number;
  skip?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
}) => {
  const { data } = await api.get('/products', { params });
  return data;
};

export const getProduct = async (id: number) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};

export const searchProducts = async (query: string) => {
  const { data } = await api.get(`/products/search`, { params: { q: query } });
  return data;
};

export const getCategories = async () => {
  const { data } = await api.get('/products/categories');
  return data;
};

export const getCategoryList = async () => {
  const { data } = await api.get('/products/category-list');
  return data;
};

export const getProductsByCategory = async (category: string) => {
  const { data } = await api.get(`/products/category/${category}`);
  return data;
};

export const addProduct = async (product: Partial<Product>) => {
  const { data } = await api.post('/products/add', product);
  return data;
};

export const updateProduct = async (id: number, product: Partial<Product>) => {
  const { data } = await api.put(`/products/${id}`, product);
  return data;
};

export const deleteProduct = async (id: number) => {
  const { data } = await api.delete(`/products/${id}`);
  return data;
};

// Auth API
export const login = async (credentials: LoginCredentials) => {
  const { data } = await api.post('/user/login', credentials);
  return data;
};

export const getCurrentUser = async () => {
  const { data } = await api.get('/auth/me');
  return data;
};

export default api;
