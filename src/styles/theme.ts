export const theme = {
  colors: {
    primary: {
      gold: '#D4AF37',
      goldLight: '#E8D7A0',
      goldDark: '#B8941F',
    },
    neutral: {
      cream: '#F5F5DC',
      offWhite: '#FFFDF9',
      warmGray: '#E8E3DC',
      deepBrown: '#3E2723',
      charcoal: '#2A1C19',
    },
    accent: {
      dustyPink: '#D4A5A5',
      blush: '#EFD3D3',
      sage: '#A8B5A2',
      sageLight: '#D8E3C8',
      terracotta: '#C67D63',
    },
    semantic: {
      success: '#8FB884',
      warning: '#E8B86D',
      error: '#C67D7D',
      info: '#A5B8D4',
    },
  },
  typography: {
    fonts: {
      heading: "'Cormorant Garamond', serif",
      body: "'Inter', sans-serif",
      accent: "'Vollkorn', serif",
    },
    sizes: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
      '4xl': '2.25rem',
      '5xl': '3rem',
    },
    weights: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    '2xl': '3rem',
    '3xl': '4rem',
  },
  borderRadius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '1rem',
    xl: '1.5rem',
    full: '9999px',
  },
  shadows: {
    sm: '0 1px 2px 0 rgba(93, 71, 66, 0.05)',
    md: '0 4px 6px -1px rgba(93, 71, 66, 0.1)',
    lg: '0 10px 15px -3px rgba(93, 71, 66, 0.1)',
    xl: '0 20px 25px -5px rgba(93, 71, 66, 0.15)',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
  },
};

export type Theme = typeof theme;
