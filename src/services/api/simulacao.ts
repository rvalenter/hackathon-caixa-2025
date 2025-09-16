import axios from "axios";

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});
const isMock = process.env.EXPO_PUBLIC_API_MOCK === "true";

export function buscarProdutos() {
  return api.get("/produtos");
}

export function simular(params: any) {
  if (isMock) {
    return api.get(`/simulacao`);
  }

  return api.post(`/simulacao`, { params });
}
