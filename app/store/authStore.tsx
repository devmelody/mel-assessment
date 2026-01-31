import { create } from "zustand";
import { AxiosError } from "axios";
import { IUser } from "../types/user";
import { AutoLogin, logoutNetwork } from "../services/authService";

interface AuthState {
  userData: IUser | null;
  isLoggedIn: boolean;
  setIsLoggedIn: (status: boolean) => void;
  token: string;
  setToken: (token: string) => void;
  setUserData: (data: IUser) => void;
  logout: () => void;
  hydrate: () => Promise<void>;
  hydrated: boolean;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  token: "",

  setToken: (token) => set({ token }),

  isLoggedIn: false,
  setIsLoggedIn: (status) => set({ isLoggedIn: status }),
  userData: null,
  hydrated: false,
  hydrate: async () => {
    const { userData, setIsLoggedIn, setUserData, logout, token, setToken } =
      get();

    if (userData && token) {
      setIsLoggedIn(true);
      set({ hydrated: true });
      return;
    }

    try {
      if (!userData || !token) {
        const { data } = await AutoLogin();
        if (!data?.access) {
          setIsLoggedIn(false);
          set({ hydrated: true });
          return;
        }
        setToken(data.access);
        const user = data.user as IUser;
        setUserData(user);
        setIsLoggedIn(true);
      }
    } catch (error) {
      if (error instanceof AxiosError && error.response?.status === 401) {
        logout();
      }
    }
    set({ hydrated: true });
  },
  setUserData: (data: IUser) => {
    set({
      userData: data,
    });
  },
  logout: () => {
    logoutNetwork();
    set({
      userData: null,
      token: "",
      isLoggedIn: false,
    });
  },
}));
