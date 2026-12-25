import {
  useMutation,
  type UseMutationResult,
} from "@tanstack/react-query";

import apiClient from "../../lib/axios";
import { useAuthStore } from "../../store/authStore";

interface LoginData {
  email: string;
  password: string;
}

interface LoginResponse {
  message: string;
  data: string;
}

const login = async (data: LoginData): Promise<string> => {
  const response = await apiClient.post<LoginResponse>(
    "/auth/login",
    data,
  );

  return response.data.data.replace(/^Bearer\s+/i, "");
};

export const useLogin = (): UseMutationResult<
  string,
  Error,
  LoginData
> => {
  const setToken = useAuthStore((state) => state.setToken);

  return useMutation<string, Error, LoginData>({
    mutationFn: login,

    onSuccess: (token): void => {
      setToken(token);
    },
  });
};
