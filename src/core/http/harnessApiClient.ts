import axios, { AxiosInstance } from 'axios';

const baseUrl: string = import.meta.env.VITE_API_BASE_URL || 'https://localhost:5001/api';

export const harnessApiClient: AxiosInstance = axios.create({
  baseURL: baseUrl,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    'X-Harness-Execution-Context': import.meta.env.VITE_API_HARNESS_ENV || 'Unknown'
  }
});
