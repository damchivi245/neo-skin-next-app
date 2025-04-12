"use client";

import { createTheme } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    green: { main: string };
    dark: { main: string };
  }
  interface PaletteOptions {
    green?: { main: string };
    dark?: { main: string };
  }
}
const theme = createTheme({
  palette: {
    primary: {
      main: "#10b981",
      contrastText: "#ffffff",
    }, // Xanh lá làm primary
    secondary: { main: "#000000" },
    success: { main: "#10b981" }, // Xanh lá cho success
    warning: { main: "#ff9800" }, // Cam
    error: { main: "#f44336" }, // Đỏ
    info: { main: "#2196f3" }, // Xanh dương

    // Màu custom
    green: { main: "#10b981" }, // Xanh lá
    dark: { main: "#1e293b" }, // Xám đậm
  },
});

export default theme;
