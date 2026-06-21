import axios from "axios";

/**
 * Central Axios instance for entire app
 * - Base URL
 * - JWT injection
 * - Global error handling
 */

const api = axios.create({
  baseURL: "https://localhost:5001/api", // change to your backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * REQUEST INTERCEPTOR
 * Automatically attach JWT token
 */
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

/**
 * RESPONSE INTERCEPTOR
 * Global error handling
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.message || "Something went wrong";

    console.error("API Error:", message);

    return Promise.reject(error);
  }
);

export default api;