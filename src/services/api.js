import axios from 'axios';

const DEFAULT_API_URL = 'https://blog.kata.academy/api';

const axiosInstance = axios.create({
  baseURL:
    import.meta.env.VITE_BLOG_API_URL?.replace(/\/$/, '') ?? DEFAULT_API_URL,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const authToken = localStorage.getItem('token');
    const configure = config;

    if (authToken && config.headers) {
      if (!configure.headers) configure.headers = {};
      configure.headers.authorization = `Bearer ${authToken}`;
    }

    return configure;
  },
  (err) => Promise.reject(err)
);

export default axiosInstance;
