import axios from 'axios';

// In production set VITE_API_URL to the backend origin, e.g. https://xxx.onrender.com
const API_BASE = `${(import.meta.env.VITE_API_URL || '').replace(/\/$/, '')}/api`;

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Failed saves and deletes must never go unnoticed. Endpoints that already show
// their own error (sign in, code runner, resume upload) are left out.
const SELF_HANDLED = /\/auth\/|\/run\/|\/submit|\/generate-practice\/|\/resume\//;

const notifyWriteFailure = (error) => {
  const method = (error.config?.method || '').toLowerCase();
  const url = error.config?.url || '';
  if (!['post', 'put', 'patch', 'delete'].includes(method)) return;
  if (SELF_HANDLED.test(url) || error.response?.status === 401) return;

  const data = error.response?.data;
  let message = 'The request failed. Please try again.';
  if (!error.response || error.response.status >= 502) {
    message = 'Cannot reach the server. Check your connection and try again.';
  } else if (typeof data === 'string' && data.trim() && data.length < 200) {
    message = data;
  } else if (data?.detail || data?.error) {
    message = data.detail || data.error;
  } else if (data && typeof data === 'object') {
    const [field, value] = Object.entries(data)[0] || [];
    if (field) message = `${field}: ${Array.isArray(value) ? value[0] : value}`;
  }
  window.dispatchEvent(new CustomEvent('api-error', { detail: { message } }));
};

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('refresh_token');

      if (refreshToken) {
        try {
          const res = await axios.post(`${API_BASE}/auth/refresh/`, { refresh: refreshToken });
          const newAccessToken = res.data.access;
          localStorage.setItem('access_token', newAccessToken);
          if (res.data.refresh) {
            localStorage.setItem('refresh_token', res.data.refresh);
          }
          api.defaults.headers.common.Authorization = `Bearer ${newAccessToken}`;
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          return api(originalRequest);
        } catch (refreshError) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          localStorage.removeItem('user');
          try {
            sessionStorage.setItem('session_expired', '1');
          } catch {
            /* storage unavailable */
          }
          window.location.href = '/login';
          return Promise.reject(refreshError);
        }
      } else {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        localStorage.removeItem('user');
      }
    }

    notifyWriteFailure(error);
    return Promise.reject(error);
  }
);

export default api;
