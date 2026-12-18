import axios from "axios";

// Set VITE_API_URL in Vercel to your deployed backend URL, including /api.
// Local development continues to use the Express server on port 5000.
const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/$/, ""),
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("shopease_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;
