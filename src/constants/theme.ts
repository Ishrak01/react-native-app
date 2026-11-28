export const palette = {
  primary: '#228B22',
  primaryDark: '#16651B',
  primarySoft: '#EAF6EC',
  ink: '#121714',
  muted: '#6E756F',
  canvas: '#F5F6F3',
  surface: '#FFFFFF',
  line: '#E5E8E3',
  whatsapp: '#25D366',
  amber: '#F5A623',
  danger: '#D64545',
  white: '#FFFFFF',
  black: '#000000',
  overlay: 'rgba(18, 23, 20, 0.45)',
} as const;

export const cardShadow = {
  shadowColor: '#0F172A',
  shadowOpacity: 0.08,
  shadowRadius: 18,
  shadowOffset: { width: 0, height: 8 },
  elevation: 4,
} as const;

export const floatingShadow = {
  shadowColor: '#0F172A',
  shadowOpacity: 0.16,
  shadowRadius: 24,
  shadowOffset: { width: 0, height: 10 },
  elevation: 12,
} as const;
