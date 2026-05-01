import axios, { AxiosError, type AxiosRequestConfig } from "axios";
import config from "./config";
import {
  getAuthRefreshToken,
  getAuthToken,
  useAuthStore,
} from "../store/useAuthStore";
import { queryClient } from "./query-client";

type AuthResponseDto = {
  accessToken: string;
  refreshToken: string;
};

type ApiErrorResponse = {
  message?: string;
};

type RequestConfigWithRetry = AxiosRequestConfig & {
  _retry?: boolean;
  _skipAuthInject?: boolean;
  _skipAuthRefresh?: boolean;
};

const api = axios.create({
  baseURL: config.BASE_URL,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  timeout: 15_000,
});

api.interceptors.request.use((req) => {
  const cfg = req as RequestConfigWithRetry;

  if (!cfg._skipAuthInject) {
    const token = getAuthToken();
    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }
  }

  return req;
});

let refreshPromise: Promise<AuthResponseDto> | null = null;

function forceLogout() {
  useAuthStore.getState().clearAuth();
  queryClient.clear();
}

function doRefresh(refreshToken: string): Promise<AuthResponseDto> {
  if (!refreshPromise) {
    refreshPromise = axios
      .post<AuthResponseDto>(
        `${config.BASE_URL}/auth/refresh`,
        { refreshToken },
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        },
      )
      .then((res) => {
        const tokens = res.data;
        useAuthStore.setState((state) => ({
          ...state,
          token: tokens.accessToken,
          refreshToken: tokens.refreshToken,
          isAuthenticated: true,
        }));
        return tokens;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

api.interceptors.response.use(
  (res) => res,
  async (error: AxiosError<ApiErrorResponse>) => {
    const originalRequest = error.config as RequestConfigWithRetry;

    if (
      error.response?.status === 401 &&
      !originalRequest?._retry &&
      !originalRequest?._skipAuthRefresh
    ) {
      const refreshToken = getAuthRefreshToken();

      if (refreshToken) {
        originalRequest._retry = true;

        try {
          const tokens = await doRefresh(refreshToken);
          const newToken = tokens.accessToken;

          originalRequest.headers = {
            ...originalRequest.headers,
            Authorization: `Bearer ${newToken}`,
          };
          return api(originalRequest);
        } catch {
          forceLogout();
        }
      } else {
        forceLogout();
      }
    }

    let message =
      error.response?.data?.message ?? error.message ?? "An error occurred";

    if (error.response?.status === 401) {
      message = "Non autorise";
    } else if (error.response?.status === 500) {
      message = "Erreur serveur. Veuillez reessayer.";
    }

    const apiError = new Error(message) as Error & { status?: number };
    apiError.status = error.response?.status;

    return Promise.reject(apiError);
  },
);

export default api;
