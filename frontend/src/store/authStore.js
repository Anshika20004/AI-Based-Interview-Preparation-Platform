// frontend/src/store/authStore.js
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: (user, token) => {
        // LOCALSTORAGE ME BHI SAVE
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        set({ user, token, isAuthenticated: true });
      },

      logout: () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        set({ user: null, token: null, isAuthenticated: false });
      },

      setUser: (user) => set({ user }),

      updateProfile: (updates) => {
        const currentUser = get().user;
        set({ user: { ...currentUser, ...updates } });
      },
    }),
    {
      name: "auth-storage",
    }
  )
);
