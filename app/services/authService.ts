import { ISignInPayload, ISignupPayload } from "../types/payload";
import { publicApi } from "./axios";

export const AutoLogin = async () => {
  const res = await publicApi.post(`/auth/token/refresh`, {});
  return res;
};

export const logoutNetwork = async () => {
  const res = await publicApi.post(`/users/logout/`, {});
  return res;
};

export const signup = async (data: ISignupPayload) => {
  const res = await publicApi.post(`/auth/register`, data);
  return res;
};
export const login = async (data: ISignInPayload) => {
  const res = await publicApi.post(`/auth/login`, data);
  return res;
};
export const verifyEmail = async (data: { token: string }) => {
  const res = await publicApi.post(`/auth/verify-email`, data);
  return res;
};
