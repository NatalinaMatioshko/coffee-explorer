import { create } from "zustand";
import { persist } from "zustand/middleware";
import * as authApi from "../api/authApi";
import type { AuthUser } from "../api/authApi";

type AuthMode = "login" | "register";

type AuthState = {
  user: AuthUser | null;
  token: string | null;
  isAuth: boolean;
  mode: AuthMode;
  isAuthModalOpen: boolean;
  setMode: (mode: AuthMode) => void;
  openAuthModal: (mode?: AuthMode) => void;
  closeAuthModal: () => void;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  hydrateSession: () => Promise<void>;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuth: false,
      mode: "login",
      isAuthModalOpen: false,

      setMode(mode) {
        set({ mode });
      },

      openAuthModal(mode) {
        set({
          isAuthModalOpen: true,
          mode: mode ?? get().mode,
        });
      },

      closeAuthModal() {
        set({ isAuthModalOpen: false });
      },

      async login(email, password) {
        const { user, token } = await authApi.login(email, password);
        set({ user, token, isAuth: true, isAuthModalOpen: false });
      },

      async register(name, email, password) {
        const { user, token } = await authApi.register(name, email, password);
        set({ user, token, isAuth: true, isAuthModalOpen: false });
      },

      logout() {
        set({
          user: null,
          token: null,
          isAuth: false,
          mode: "login",
        });
      },

      async hydrateSession() {
        const { token } = get();
        if (!token) {
          set({ user: null, isAuth: false });
          return;
        }
        try {
          const { user } = await authApi.me();
          set({ user, isAuth: true });
        } catch {
          set({ user: null, token: null, isAuth: false });
        }
      },
    }),
    {
      name: "auth-store",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuth: state.isAuth,
      }),
    },
  ),
);
