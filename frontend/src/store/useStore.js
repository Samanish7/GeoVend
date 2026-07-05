import { create } from 'zustand'

// Global app state (Phase 1: minimal, expand in later phases)
export const useStore = create((set) => ({
  theme: 'dark',
  toggleTheme: () =>
    set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

  backendStatus: 'unknown',
  aiStatus: 'unknown',
  setBackendStatus: (status) => set({ backendStatus: status }),
  setAiStatus: (status) => set({ aiStatus: status })
}))
