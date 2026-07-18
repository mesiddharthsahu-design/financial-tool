"use client";
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#14213D", // deep ink navy
    },
    secondary: {
      main: "#C9A227", // gold accent
    },
    success: {
      main: "#2F6846", // ledger green - income
    },
    error: {
      main: "#9B2C2C", // ledger red - expense
    },
    background: {
      default: "#FAF9F6", // paper
      paper: "#FFFFFF",
    },
    text: {
      primary: "#14213D",
      secondary: "#5C6470",
    },
  },
  typography: {
    fontFamily: "Inter, Arial, sans-serif",
    h3: {
      fontFamily: "Fraunces, Georgia, serif",
      fontWeight: 600,
    },
    h4: {
      fontFamily: "Fraunces, Georgia, serif",
      fontWeight: 600,
    },
    h5: {
      fontFamily: "Fraunces, Georgia, serif",
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 4,
  },
});

export default theme;
