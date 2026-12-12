import axios from "axios";

export const apiClient = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Required to send/receive HTTP-only cookies
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

const processQueue = (error: unknown) => {
  failedQueue.forEach((prom) => {
    if (error) prom.reject(error);
    else prom.resolve(undefined);
  });
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Intercept 401s to trigger a token refresh flow
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        // Queue this request until the refresh finishes
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then(() => apiClient(originalRequest));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Refresh token is stored in an httpOnly cookie;
        // the browser sends it automatically.
        await axios.post(
          `${apiClient.defaults.baseURL}/auth/token/refresh/`,
          {},
          { withCredentials: true },
        );
        processQueue(null);
        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        const requestUrl =
          typeof originalRequest.url === "string"
            ? originalRequest.url.replace(/^\/+/, "")
            : "";
        const isAuthCheck = requestUrl.startsWith("auth/me");
        if (
          !isAuthCheck &&
          typeof window !== "undefined" &&
          !window.location.pathname.startsWith("/auth/")
        ) {
          const redirectTo = `${window.location.pathname}${window.location.search}`;
          window.location.assign(
            `/auth/login?redirect=${encodeURIComponent(redirectTo)}`,
          );
        }
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  },
);
