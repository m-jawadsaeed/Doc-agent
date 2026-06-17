import axios from "axios";

import { useAuthStore } from "../store/auth.store";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

let refreshing = false;

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;

      try {
        if (!refreshing) {
          refreshing = true;

          const response = await axios.post(
            `${import.meta.env.VITE_API_URL}/auth/refresh`,
            {},
            {
              withCredentials: true,
            },
          );

          const token = response.data.accessToken;

          const store = useAuthStore.getState();

          if (store.user) {
            store.setAuth(store.user, token);
          }

          refreshing = false;
        }

        return api(original);
      } catch {
        useAuthStore.getState().logout();

        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  },
);

export { api };
