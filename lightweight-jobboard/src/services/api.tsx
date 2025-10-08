import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000/",
  timeout: 10000,
});

api.interceptors.response.use(
  res => res,
  err => {
    console.error("[API ERROR]", err?.response?.status, err?.message);
    return Promise.reject(err);
  }
);

export default api;