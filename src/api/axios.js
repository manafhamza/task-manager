import axios from "axios";

// Create Axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_PATH, // Your Laravel API base URL
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Request interceptor to add token automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Optional: Response interceptor for 401 (token expired)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // You can handle logout or token refresh here
       const currentPath = location.pathname;
       if (currentPath === "/login") {
            // Already on login page → show message
            return  (error.response.data.error || "Invalid credentials or token expired");
          } else {
            // Not on login page → redirect to login
            localStorage.removeItem("token"); // clear token
            location.href = "/login";
          }
    }
    return Promise.reject(error);
  }
);

export default api;
