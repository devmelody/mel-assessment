import axios from "axios";

import { AutoLogin } from "./authService";
import { useAuthStore } from "../store/authStore";

const baseConfig = {
  baseURL: `/api/v1`,
  withCredentials: true,
};

export const publicApi = axios.create({
  ...baseConfig,
});

export const privateApi = axios.create({
  ...baseConfig,
});

privateApi.interceptors.request.use(
  (request) => {
    const token = useAuthStore.getState().token;
    if (token) {
      request.headers.Authorization = `Bearer ${token}`;
    }
    return request;
  },
  (error) => Promise.reject(error),
);

privateApi.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    const OriginalRequest = error.config;

    const logout = useAuthStore.getState().logout;
    const setToken = useAuthStore.getState().setToken;
    const setUserData = useAuthStore.getState().setUserData;

    if (OriginalRequest._retry) {
      logout();
      return Promise.reject(error);
    }
    OriginalRequest._retry = true;

    if (error?.response?.status === 401) {
      try {
        const { data } = await AutoLogin();
        if (!data?.access_token) {
          logout();
          return Promise.reject(error);
        }
        setToken(data.access_token);
        const user = data.user;
        setUserData({
          ...user,
        });
        OriginalRequest.headers.Authorization = `Token ${data.access_token}`;
        return privateApi(OriginalRequest);
      } catch {
        logout();
      }
    }
    return Promise.reject(error);
  },
);
