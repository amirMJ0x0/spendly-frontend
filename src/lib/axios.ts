import axios from "axios";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "/api/v1",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Required to send/receive HTTP-only cookies
});

// Response interceptor for central API error handling or token refresh triggers
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Intercept 401s if a refresh flow is triggered by backend response
    return Promise.reject(error);
  },
);
