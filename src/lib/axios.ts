import axios, { type AxiosError } from "axios";

import { useAuthStore } from "../store/authStore";

const apiClient = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/v1`,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,

  (error: unknown): Promise<never> => {
    if (axios.isAxiosError(error)) {
      const axiosError: AxiosError = error;

      console.error(
        "API Error:",
        axiosError.response?.data ?? axiosError.message,
      );

      return Promise.reject(axiosError);
    }

    if (error instanceof Error) {
      console.error("API Error:", error.message);

      return Promise.reject(error);
    }

    const unknownError = new Error("Unknown API error");

    console.error("API Error:", unknownError.message);

    return Promise.reject(unknownError);
  },
);

export default apiClient;