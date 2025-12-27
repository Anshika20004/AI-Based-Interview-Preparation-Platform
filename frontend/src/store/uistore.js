import { create } from 'zustand'

export const useUIStore = create((set) => ({
  sidebarOpen: false,
  notificationCount: 0,

  setSidebarOpen: (isOpen) => set({ sidebarOpen: isOpen }),

  toggleSidebar: () => {
    set((state) => ({ sidebarOpen: !state.sidebarOpen }))
  },

  setNotificationCount: (count) => set({ notificationCount: count }),

  addNotification: () => {
    set((state) => ({ notificationCount: state.notificationCount + 1 }))
  }
}))
