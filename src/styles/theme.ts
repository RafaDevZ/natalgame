export const theme = {
  colors: {
    background: '#111b18',
    surface: '#1b2923',
    surfaceRaised: '#26352c',
    text: '#f3eddd',
    textMuted: '#b9c2ae',
    accent: '#c9a86c',
    accentRed: '#8e403b',
    border: '#425044',
  },
  fonts: {
    body: "'Trebuchet MS', sans-serif",
    display: "Georgia, serif",
  },
  radii: { small: '12px', large: '24px' },
} as const

export type AppTheme = typeof theme
