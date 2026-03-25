import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create<any>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      login: (user: any, token: string) => set({ user, token, isAuthenticated: true }),
      logout: () => set({ user: null, token: null, isAuthenticated: false }),
    }),
    { name: 'auth-storage' }
  )
);

export const useBlogStore = create<any>((set) => ({
  selectedBlog: null,
  blogs: [],
  setSelectedBlog: (blog: any) => set({ selectedBlog: blog }),
  setBlogs: (blogs: any[]) => set({ blogs }),
}));
