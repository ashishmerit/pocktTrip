import { Platform, type TextStyle } from 'react-native';

export const palette = {
  canvas: '#F6F5F0',
  paper: '#FFFFFF',
  field: '#FBFCF9',
  ink: '#172620',
  muted: '#7A827B',
  line: '#E5E8E2',
  forest: '#183C32',
  forestLight: '#285848',
  mint: '#DDE9DE',
  lime: '#D7E56B',
  peach: '#F4C9A8',
  paleBlue: '#DDEAF0',
  dangerSurface: '#FCEBE5',
  danger: '#C25343',
} as const;

export const space = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const radius = {
  sm: 14,
  md: 20,
  lg: 28,
  pill: 999,
} as const;

export const shadows = {
  card: '0 6px 18px rgba(23, 38, 32, 0.05)',
  lifted: '0 8px 24px rgba(23, 38, 32, 0.06)',
  hero: '0 14px 30px rgba(23, 38, 32, 0.14)',
} as const;

const displayFamily = Platform.select({ ios: 'Georgia', android: 'serif', default: 'Georgia' }) ?? 'serif';

export const fonts = {
  display: displayFamily,
  body: Platform.select({ ios: 'System', android: 'sans-serif', default: 'system-ui' }) ?? 'sans-serif',
} as const;

export const typography: Record<'display' | 'heading' | 'serifTitle' | 'title' | 'body' | 'bodyStrong' | 'caption' | 'eyebrow', TextStyle> = {
  display: { fontFamily: displayFamily, fontSize: 42, lineHeight: 47, letterSpacing: -1.4, fontWeight: '400' },
  heading: { fontFamily: displayFamily, fontSize: 32, lineHeight: 37, letterSpacing: -0.7, fontWeight: '400' },
  serifTitle: { fontFamily: displayFamily, fontSize: 21, lineHeight: 27, letterSpacing: -0.4, fontWeight: '400' },
  title: { fontSize: 21, lineHeight: 27, letterSpacing: -0.45, fontWeight: '700' },
  body: { fontSize: 14, lineHeight: 21, fontWeight: '400' },
  bodyStrong: { fontSize: 14, lineHeight: 20, fontWeight: '700' },
  caption: { fontSize: 12, lineHeight: 17, fontWeight: '500' },
  eyebrow: { fontSize: 10, lineHeight: 14, fontWeight: '800', letterSpacing: 1.25, textTransform: 'uppercase' },
};
