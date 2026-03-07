import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // سيقرأ الرابط تلقائياً من .env
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// إضافة التوكن تلقائياً إذا كان موجوداً في الـ LocalStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
