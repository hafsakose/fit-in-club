/**
 * FIT in CLUB Serdivan — Shared Design Tokens
 * Web (Tailwind/CSS) ve gelecekte React Native / Expo mobil uygulaması için ortak marka paleti.
 */
export const brandTheme = {
  colors: {
    // Ana marka renkleri (@fitinclub.serdivan logo ve salon atmosferi)
    obsidian: '#090A0B',
    surface: '#111316',
    surfaceElevated: '#181B20',
    border: '#242930',
    lime: '#8EFF00',
    limeMuted: '#72CC00',
    limeSoft: 'rgba(142, 255, 0, 0.12)',
    white: '#F7F8FA',
    textSecondary: '#A1A8B3',
    textMuted: '#6B7280',
    // Kadınlara Özel ("Kadın Kadına / Kız Kıza") kampanya aksanı
    campaignMagenta: '#F42A8B',
    campaignMagentaSoft: 'rgba(244, 42, 139, 0.14)',
    // Sıcak vurgu (Fit Bar & sezonluk)
    amber: '#F59E0B',
  },
  radii: {
    sm: 8,
    md: 14,
    lg: 20,
    xl: 28,
    full: 9999,
  },
  typography: {
    displayFont: 'Barlow Condensed',
    bodyFont: 'Plus Jakarta Sans',
  },
} as const;

export type BrandTheme = typeof brandTheme;
