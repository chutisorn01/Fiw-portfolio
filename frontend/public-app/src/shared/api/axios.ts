import axios, { AxiosError } from 'axios';
import { env } from '@/shared/config/env';
import { ApiErrorPayload, NormalizedApiError } from '@/shared/types/api';

export const apiClient = axios.create({
  baseURL: env.apiUrl,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorPayload>) => {
    const status = error.response?.status;
    const payload = error.response?.data;

    const message =
      payload?.message ?? error.message ?? 'An unexpected error occurred';
    const code = payload?.error?.code ?? 'NETWORK_ERROR';
    const details = payload?.error?.details ?? [];

    return Promise.reject(new NormalizedApiError(message, code, status, details));
  },
);

