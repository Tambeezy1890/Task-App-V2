import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5050",
  withCredentials: true, // required for refresh cookie
});

// 🔐 store access token in memory (better than localStorage)
let accessToken = localStorage.getItem("token") || null;

export const setAccessToken = (token) => {
  accessToken = token;
  localStorage.setItem("token", token); // optional (you can remove for stricter security)
};

// ======================
// REQUEST INTERCEPTOR
// ======================
api.interceptors.request.use(
  (config) => {
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ======================
// RESPONSE INTERCEPTOR
// ======================

let isRefreshing = false;
let failedQueue = [];

// process queued requests
const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });

  failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // ❌ if not 401 → reject
    if (error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // prevent infinite loop
    if (originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // ======================
    // 🔁 HANDLE REFRESH
    // ======================

    if (isRefreshing) {
      // queue requests while refreshing
      return new Promise((resolve, reject) => {
        failedQueue.push({
          resolve: (token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            resolve(api(originalRequest));
          },
          reject: (err) => reject(err),
        });
      });
    }

    isRefreshing = true;

    try {
      const res = await axios.post(
        "http://localhost:5050/auth/refresh",
        {},
        { withCredentials: true },
      );

      const newToken = res.data.accessToken;

      setAccessToken(newToken);

      processQueue(null, newToken);

      // retry original request
      originalRequest.headers.Authorization = `Bearer ${newToken}`;
      return api(originalRequest);
    } catch (refreshError) {
      processQueue(refreshError, null);

      // logout scenario
      localStorage.removeItem("token");
      accessToken = null;

      console.log("Session expired - redirect to login");

      return Promise.reject(refreshError);
    } finally {
      isRefreshing = false;
    }
  },
);

export default api;
