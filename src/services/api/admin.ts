import axios from 'axios';

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export function storeProduct(data: any) {
  return api.post('/produtos', data);
}

export function destroyProduct(id: string) {
  return api.delete(`/produtos/${id}`);
}

export function updateProduct(id: string, data: any) {
  return api.put(`/produtos/${id}`, data);
}
