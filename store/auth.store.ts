// store/auth.store.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { STORAGE_KEYS } from "@/lib/constants";
import { LoginDataType, PermissionDataType } from "@/types/auth.types";
import Cookies from "js-cookie";

interface AuthState {
  user: LoginDataType["userInfo"] | null;
  permissions: PermissionDataType[] | null;

  _hasHydrated: boolean;
  setHasHydrated: (state: boolean) => void;
  setAuth: (data: LoginDataType, permissions: PermissionDataType[]) => void;
  setMe: (
    user: LoginDataType["userInfo"],
    permissions: PermissionDataType[],
  ) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      permissions: null,
      _hasHydrated: false,

      setHasHydrated: (state) => set({ _hasHydrated: state }),

      
      setAuth: (data, permissions) => {
        Cookies.set(STORAGE_KEYS.TOKEN, data.accessToken);
        Cookies.set(STORAGE_KEYS.REFRESH_TOKEN, data.refreshToken);
        set({
          user: data.userInfo,
          permissions,
        });
      },

      setMe: (user, permissions) => {
        set({ user, permissions });
      },

      logout: () => {
        Cookies.remove(STORAGE_KEYS.TOKEN);
        Cookies.remove(STORAGE_KEYS.REFRESH_TOKEN);
        Cookies.remove("allowed-urls");
        set({ user: null, permissions: null });
      },
    }),
    {
      name: STORAGE_KEYS.AUTH_STATE,
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
