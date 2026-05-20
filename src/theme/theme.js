import { createTheme } from '@mui/material/styles';

const lightPalette = {
  primary: {
    main: '#6C63FF',
    light: '#8B84FF',
    dark: '#4A3FCC'
  },
  secondary: {
    main: '#00C2FF',
    light: '#33D4FF',
    dark: '#0099CC'
  },
  accent: {
    main: '#7F5AF0'
  },
  success: {
    main: '#10B981'
  },
  error: {
    main: '#EF4444'
  },
  warning: {
    main: '#F59E0B'
  },
  background: {
    default: '#F8FAFC',
    paper: '#FFFFFF'
  },
  text: {
    primary: '#0F172A',
    secondary: '#475569'
  },
  divider: '#E2E8F0'
};

const darkPalette = {
  primary: {
    main: '#6C63FF',
    light: '#8B84FF',
    dark: '#4A3FCC'
  },
  secondary: {
    main: '#00C2FF',
    light: '#33D4FF',
    dark: '#0099CC'
  },
  accent: {
    main: '#7F5AF0'
  },
  success: {
    main: '#10B981'
  },
  error: {
    main: '#EF4444'
  },
  warning: {
    main: '#F59E0B'
  },
  background: {
    default: '#0F172A',
    paper: '#1E293B'
  },
  text: {
    primary: '#F1F5F9',
    secondary: '#CBD5E1'
  },
  divider: '#334155'
};

const typography = {
  fontFamily: '"Inter", sans-serif',
  h1: {
    fontSize: '2.5rem',
    fontWeight: 700,
    letterSpacing: '-0.02em'
  },
  h2: {
    fontSize: '2rem',
    fontWeight: 700,
    letterSpacing: '-0.02em'
  },
  h3: {
    fontSize: '1.75rem',
    fontWeight: 600,
    letterSpacing: '-0.01em'
  },
  h4: {
    fontSize: '1.5rem',
    fontWeight: 600,
    letterSpacing: '-0.01em'
  },
  h5: {
    fontSize: '1.25rem',
    fontWeight: 600
  },
  h6: {
    fontSize: '1rem',
    fontWeight: 600
  },
  subtitle1: {
    fontSize: '1rem',
    fontWeight: 500,
    lineHeight: 1.5
  },
  subtitle2: {
    fontSize: '0.875rem',
    fontWeight: 500,
    lineHeight: 1.43
  },
  body1: {
    fontSize: '1rem',
    fontWeight: 400,
    lineHeight: 1.5
  },
  body2: {
    fontSize: '0.875rem',
    fontWeight: 400,
    lineHeight: 1.43
  },
  button: {
    textTransform: 'none',
    fontWeight: 500,
    fontSize: '1rem'
  }
};

const commonComponentOverrides = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: '0.5rem',
        textTransform: 'none',
        fontWeight: 500,
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 10px 20px rgba(0, 0, 0, 0.1)'
        }
      },
      contained: {
        boxShadow: '0 4px 12px rgba(108, 99, 255, 0.15)'
      }
    }
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: '1rem',
        border: '1px solid rgba(0, 0, 0, 0.05)',
        backdropFilter: 'blur(10px)',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
        }
      }
    }
  },
  MuiPaper: {
    styleOverrides: {
      root: {
        backgroundImage: 'none'
      }
    }
  },
  MuiTextField: {
    styleOverrides: {
      root: {
        '& .MuiOutlinedInput-root': {
          borderRadius: '0.5rem',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)'
          },
          '&.Mui-focused': {
            boxShadow: '0 4px 20px rgba(108, 99, 255, 0.25)'
          }
        }
      }
    }
  },
  MuiDialog: {
    styleOverrides: {
      paper: {
        borderRadius: '1rem',
        backdropFilter: 'blur(10px)'
      }
    }
  }
};

export const createAppTheme = (mode) => {
  const palette = mode === 'light' ? lightPalette : darkPalette;

  return createTheme({
    palette: {
      mode,
      ...palette
    },
    typography,
    components: commonComponentOverrides,
    shape: {
      borderRadius: 8
    }
  });
};

export { lightPalette, darkPalette, typography };
