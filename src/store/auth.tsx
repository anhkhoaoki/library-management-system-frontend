import { create } from 'zustand'

interface AuthState {
  isLoggedIn: boolean
  login: () => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  // ÉP BUỘC LUÔN LUÔN LÀ TRUE
  isLoggedIn: true, 
  
  // Mấy hàm này tạm thời không cần làm gì, hoặc cứ set true
  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: true }), 
}))