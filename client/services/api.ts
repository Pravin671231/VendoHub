import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true, // Sends HTTP-only cookies automatically
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor (Logs outgoing requests in development)
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (process.env.NODE_ENV !== 'production') {
      console.info(
        `[API REQ] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`,
        {
          params: config.params,
          data: config.data,
        }
      );
    }
    return config;
  },
  (error: AxiosError) => {
    console.error('[API REQ ERROR]', error.message);
    return Promise.reject(error);
  }
);

// Response Interceptor (Logs responses/errors and catches 401s)
api.interceptors.response.use(
  (response) => {
    if (process.env.NODE_ENV !== 'production') {
      console.info(
        `[API RES] ${response.status} ${response.config.method?.toUpperCase()} ${response.config.url}`,
        response.data
      );
    }
    return response;
  },
  (error: AxiosError) => {
    const status = error.response?.status;
    const method = error.config?.method?.toUpperCase();
    const url = error.config?.url;

    console.error(`[API ERR] ${status ?? 'NETWORK_ERR'} ${method} ${url}`, {
      message: error.message,
      data: error.response?.data,
    });

    if (status === 401 && typeof window !== 'undefined') {
      window.dispatchEvent(new Event('auth:session-expired'));
    }

    return Promise.reject(error);
  }
);
