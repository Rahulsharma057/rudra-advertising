import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#D4A017",
    },
    secondary: {
      main: "#111111",
    },
    background: {
      default: "#FFFFFF",
      paper: "#F8F8F8",
    },
    text: {
      primary: "#111111",
      secondary: "#555555",
    },
  },

  typography: {
    fontFamily: "var(--font-inter)",

    h1: {
      fontSize: "4rem",
      fontWeight: 700,
    },

    h2: {
      fontSize: "3rem",
      fontWeight: 700,
    },

    h3: {
      fontSize: "2rem",
      fontWeight: 600,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 12,
  },
});

export default theme;