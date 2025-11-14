import routesPath from "@/utils/routes";
import { create } from "zustand";
import { persist } from "zustand/middleware";

const { SIGNIN_ROUTE } = routesPath;
interface User {
  id: string;
  email: string;
  name?: string;
  [key: string]: any;
}

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  user: User | null;
  tempData: string | null; // Store encrypted data temporarily
  setAccessToken: (accessToken: string) => void;
  setRefreshToken: (refreshToken: string) => void;
  setUser: (user: User) => void;
  setTempData: (data: string | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      user: null,
      tempData: null,
      setAccessToken: (accessToken) =>
        set({ accessToken, isAuthenticated: true }),
      setRefreshToken: (refreshToken) =>
        set({ refreshToken, isAuthenticated: true }),
      setUser: (user) => set({ user }),
      setTempData: (data) => set({ tempData: data }),
      logout: () => {
        set({
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
          user: null,
          tempData: null,
        });
        localStorage.clear();
        window.location.href = `/${SIGNIN_ROUTE}`;
      },
    }),
    {
      name: "auth-storage",
    }
  )
);
