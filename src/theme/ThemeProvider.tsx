import { blue, red } from '@mui/material/colors';
import { ThemeProvider as MuiProvider, createTheme } from '@mui/material/styles';
import type React from 'react';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    poster: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    poster?: React.CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    poster: true;
  }
}

interface ThemeProviderProps {
    children: React.ReactNode
}

export default function ThemeProvider({children}: ThemeProviderProps) {
    
    const theme = createTheme({
        palette: {
            primary: {
                main: red[500],
                light: red[100],
                dark: red[900],
                contrastText: red[200],
            },
            secondary: {
                main: blue[500],
                dark: blue[900],
            },
            error: { main: '#f44336' },
            warning: { main: '#ff9800' },
            info: { main: '#2196f3' },
            success: { main: '#4caf50' },
        },
        typography: {
            poster: {
              fontSize: 64,
              color: 'red',
            },
            // Disable h3 variant
            h3: undefined,
          },
          components: {
            MuiTypography: {
              defaultProps: {
                variantMapping: {
                  // Map the new variant to render a <h1> by default
                  poster: 'h1',
                },
              },
            },
          },
        
    });
    
    return (
        <MuiProvider theme={theme}>
            {children}
        </MuiProvider>
    );
}
