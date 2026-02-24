// src/theme/theme.js
import { createTheme } from "@mui/material/styles";

// Create a theme instance compatible with Material UI 7.0.2
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#0066CC",
      light: "#4D94FF",
      dark: "#004C99",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#FF9900",
      light: "#FFAD33",
      dark: "#CC7A00",
      contrastText: "#000000",
    },
    error: {
      main: "#F44336",
    },
    warning: {
      main: "#FF9800",
    },
    info: {
      main: "#2196F3",
    },
    success: {
      main: "#4CAF50",
    },
    background: {
      default: "#F8F8F8",
      paper: "#FFFFFF",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

export default theme;
