import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#B85C78',
      light: '#F3C6D3',
      dark: '#964560',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#8D7179',
    },
    background: {
      default: '#FFF7F9',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#4A3A40',
      secondary: '#8D7179',
    },
    success: { main: '#6FA88A' },
    warning: { main: '#D9965B' },
    error: { main: '#C94F5D' },
  },
  typography: {
    fontFamily: '"Poppins", sans-serif',
    h4: { fontWeight: 600 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 500 },
  },
  shape: {
    borderRadius: 14,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 999, boxShadow: 'none', paddingLeft: 20, paddingRight: 20 },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #F8E1E8',
          boxShadow: '0 6px 18px rgba(184, 92, 120, 0.08)',
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          color: '#4A3A40',
          boxShadow: '0 1px 0 #F8E1E8',
        },
      },
    },
  },
});

export default theme;