import { create } from "zustand";

interface ThemeState {
  themeMode: string;
  toggleThemeMode: () => void;
  setThemeMode: (mode:string) => void;
}

const useThemeStore = create<ThemeState>((set) => ({
  themeMode: "light", 
  toggleThemeMode: () =>
    set((state) => ({
      themeMode: state.themeMode === "light" ? "dark" : "light",
    })),
  setThemeMode: (mode) => set({ themeMode: mode }),
}));

export default useThemeStore;
