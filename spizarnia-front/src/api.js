import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5289/api",
});

// Ten kod automatycznie dodaje nagłówek z ID użytkownika do każdego zapytania
api.interceptors.request.use((config) => {
  const userId = localStorage.getItem("userId");
  if (userId) {
    config.headers["X-User-Id"] = userId;
  }
  return config;
});

export default api;
