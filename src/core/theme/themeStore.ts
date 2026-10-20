import { create } from 'zustand';
import { darkColors, lightColors, type ThemeColors } from './tokens';

export type ThemeMode = 'light' | 'dark';

type ThemeState = {
  mode: ThemeMode;
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
};

export const useThemeStore = create<ThemeState>((set) => ({
  mode: 'light',
  colors: lightColors,
  isDark: false,
  toggleTheme: () =>
    set((state) => {
      const nextMode: ThemeMode = state.mode === 'light' ? 'dark' : 'light';
      return {
        mode: nextMode,
        colors: nextMode === 'dark' ? darkColors : lightColors,
        isDark: nextMode === 'dark',
      };
    }),
  setTheme: (mode: ThemeMode) =>
    set({
      mode,
      colors: mode === 'dark' ? darkColors : lightColors,
      isDark: mode === 'dark',
    }),
}));
