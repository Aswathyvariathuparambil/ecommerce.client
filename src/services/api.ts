import axios from "axios";

const api = axios.create({
  // Using a relative path leverages the proxy configured in vite.config.ts
  baseURL: "/api",
});

export default api;
