import axios from "axios";
import { authClient } from "./authClient";

export const api = axios.create({ baseURL: process.env.NEXT_PUBLIC_API_URL });

api.interceptors.request.use(async (config) => {
  const { data } = await authClient.token();
  if (data) config.headers.Authorization = `Bearer ${data.token}`;
  return config;
});
