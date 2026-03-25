import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: { 'Content-Type': 'application/json' },
      withCredentials: true,
    });

    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('auth_token');
        if (token) config.headers.Authorization = `Bearer ${token}`;
        return config;
      },
      (error) => Promise.reject(error)
    );
  }

  async get<T>(url: string, config?: AxiosRequestConfig) { return this.client.get<T>(url, config); }
  async post<T>(url: string, data?: any, config?: AxiosRequestConfig) { return this.client.post<T>(url, data, config); }
  async put<T>(url: string, data?: any, config?: AxiosRequestConfig) { return this.client.put<T>(url, data, config); }
  async delete<T>(url: string, config?: AxiosRequestConfig) { return this.client.delete<T>(url, config); }
}

export const api = new ApiClient();
