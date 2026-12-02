// Sistema visual "Santiago al atardecer" (propuesta C).
export const colors = {
    background: '#08091a',
    backgroundRaised: '#0f1130',
    surface: '#12143a',
    surfaceRaised: '#1a1d4a',

    text: '#f4f1ec',
    textMuted: '#a7a9c9',
    textSoft: '#d9d6e8',

    primary: '#f4f1ec',
    onPrimary: '#08091a',

    orange: '#ff7a45',
    rose: '#ff3d7f',
    violet: '#7b6cff',
    cobalt: '#3d5afe',
    online: '#3ee08f',

    accent: '#ff3d7f',
    border: 'rgba(255, 255, 255, 0.09)',
    borderStrong: 'rgba(255, 255, 255, 0.22)',
} as const;

// Degradado de atardecer, de izquierda a derecha.
export const dusk = {
    colors: [colors.orange, colors.rose, colors.violet, colors.cobalt],
    locations: [0, 0.45, 0.75, 1],
} as const;

export const duskCss =
    'linear-gradient(100deg, #ff7a45 0%, #ff3d7f 45%, #7b6cff 75%, #3d5afe 100%)';

export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 40,
    xxl: 64,
    xxxl: 112,
} as const;

export const radius = {
    sm: 10,
    md: 14,
    lg: 22,
    xl: 26,
    xxl: 32,
    pill: 999,
} as const;

export const typography = {
    title: 36,
    subtitle: 22,
    body: 17,
    small: 14,
} as const;

export const fonts = {
    display: 'Unbounded_800ExtraBold',
    displayBold: 'Unbounded_700Bold',
    heading: 'Unbounded_700Bold',
    headingBold: 'Unbounded_800ExtraBold',

    body: 'Manrope_400Regular',
    bodyMedium: 'Manrope_500Medium',
    bodySemiBold: 'Manrope_600SemiBold',
    bodyBold: 'Manrope_700Bold',

    code: 'JetBrainsMono_500Medium',
} as const;

export const layout = {
    maxWidth: 1240,
} as const;

// Margen lateral: 5 % del ancho, nunca menos de 16 px.
export function gutter(width: number) {
    return Math.max(16, Math.round(width * 0.05));
}
