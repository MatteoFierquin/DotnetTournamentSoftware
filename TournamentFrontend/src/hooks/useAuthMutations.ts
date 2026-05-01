import { useMutation } from "@tanstack/react-query";
import api from "../lib/api";
import { userFromAccessToken } from "../lib/auth";
import { useAuthStore } from "../store/useAuthStore";

type LoginInput = {
  email: string;
  password: string;
};

type RegisterInput = {
  username: string;
  email: string;
  password: string;
};

type AuthResponseDto = {
  accessToken: string;
  refreshToken: string;
};

export function useLoginMutation() {
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: async (input: LoginInput) => {
      const response = await api.post<AuthResponseDto>("/auth/login", {
        Email: input.email,
        Password: input.password,
      });
      return response.data;
    },
    onSuccess: (data) => {
      const user = userFromAccessToken(data.accessToken);
      setAuth(data.accessToken, data.refreshToken, user);
    },
  });
}

export function useRegisterMutation() {
  const setAuth = useAuthStore((s) => s.setAuth);

  return useMutation({
    mutationFn: async (input: RegisterInput) => {
      const response = await api.post<AuthResponseDto>("/auth/register", {
        Username: input.username,
        Email: input.email,
        Password: input.password,
      });
      return response.data;
    },
    onSuccess: (data) => {
      const user = userFromAccessToken(data.accessToken);
      setAuth(data.accessToken, data.refreshToken, user);
    },
  });
}
