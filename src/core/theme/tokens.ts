/**
 * Design tokens for EasyLink Mobile — Senior UI/UX Theme System.
 * Supports dual light/dark modes and Cairo typography hierarchy.
 */

export const fonts = {
  regular: 'Cairo_400Regular',
  medium: 'Cairo_500Medium',
  semiBold: 'Cairo_600SemiBold',
  bold: 'Cairo_700Bold',
  extraBold: 'Cairo_800ExtraBold',
} as const;

export const lightColors = {
  /** Deep Ocean Teal used on hero gradients and primary headers */
  primaryDark: '#051E28',
  primary: '#082E3D',
  primaryLight: '#0E495D',
  /** Glowing cyan for progress, active tabs, and primary actions */
  accent: '#189BA3',
  accentSoft: '#E6F6F7',
  /** Semantic states */
  success: '#15803D',
  successSoft: '#DCFCE7',
  warning: '#B45309',
  warningSoft: '#FEF3C7',
  danger: '#B91C1C',
  dangerSoft: '#FEE2E2',
  /** Canvas & card surfaces */
  background: '#F4F7F9',
  surface: '#FFFFFF',
  surfaceSubtle: '#F8FBFC',
  /** Text & hierarchy */
  text: '#07202B',
  textSecondary: '#3F5967',
  textMuted: '#688290',
  /** Dividers and input borders */
  border: '#D7E0E6',
  borderLight: '#EDF2F5',
} as const;

export const darkColors = {
  /** OLED Petroleum Teal for dark surfaces */
  primaryDark: '#021017',
  primary: '#051E28',
  primaryLight: '#092F3E',
  /** Vibrant neon cyan for dark contrast */
  accent: '#20B6C2',
  accentSoft: 'rgba(32, 182, 194, 0.16)',
  /** Semantic states */
  success: '#22C55E',
  successSoft: 'rgba(34, 197, 94, 0.18)',
  warning: '#F59E0B',
  warningSoft: 'rgba(245, 158, 11, 0.18)',
  danger: '#EF4444',
  dangerSoft: 'rgba(239, 68, 68, 0.18)',
  /** Canvas & card surfaces */
  background: '#031017',
  surface: '#07212C',
  surfaceSubtle: '#0A2B39',
  /** Text & hierarchy */
  text: '#FFFFFF',
  textSecondary: '#C5D8E2',
  textMuted: '#7D9AAA',
  /** Dividers and input borders */
  border: '#10394A',
  borderLight: '#0B2936',
} as const;

/** Default active colors */
export const colors = lightColors;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radii = {
  sm: 8,
  md: 16,
  lg: 20,
  pill: 999,
} as const;

export const typography = {
  title: 22,
  subtitle: 14,
  body: 16,
  caption: 12,
} as const;

export type ColorToken = keyof typeof colors;
export type ThemeColors = {
  [K in keyof typeof lightColors]: string;
};

