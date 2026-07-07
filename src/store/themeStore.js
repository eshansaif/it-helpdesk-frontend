import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Light-mode-first theme store. The system spec calls for a light-mode
 * dashboard; this store still exists so Settings can offer a toggle and the
 * preference is preserved, without changing the default experience.
 */
export const useThemeStore = create()(
  persist(
    (set) => ({
      theme: 'light',
      sidebarCollapsed: false,
      setTheme: (theme) => set({ theme }),
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
    }),
    { name: 'helpdesk-theme' }
  )
);
