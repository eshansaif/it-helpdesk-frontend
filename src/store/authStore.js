import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import Cookies from 'js-cookie';
import { TOKEN_COOKIE } from '@/lib/axios';

/**
 * Holds the currently authenticated user + auth actions.
 * The JWT itself lives in a cookie (readable by middleware + axios);
 * this store persists the (non-sensitive) user profile to localStorage so
 * the UI can render immediately on refresh without waiting on a request.
 */
export const useAuthStore = create()(
  persist(
    (set) => ({
      user: null,
      isHydrated: false,

      setUser: (user) => set({ user }),

      setSession: (token, user) => {
        Cookies.set(TOKEN_COOKIE, token, { expires: 1, sameSite: 'lax' });
        set({ user });
      },

      clearSession: () => {
        Cookies.remove(TOKEN_COOKIE);
        set({ user: null });
      },

      setHydrated: (value) => set({ isHydrated: value }),
    }),
    {
      name: 'helpdesk-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ user: state.user }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    }
  )
);
