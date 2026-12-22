import { createTheme } from "@mui/material/styles";

export type ThemeMode = "light" | "dark";

export function createAppTheme(mode: ThemeMode) {
  const dark = mode === "dark";

  return createTheme({
    palette: {
      mode,
      primary: { main: dark ? "#818cf8" : "#6366f1" },
      secondary: { main: dark ? "#22d3ee" : "#06b6d4" },
      background: {
        default: dark ? "#080b14" : "#f0f2ff",
        paper: dark ? "#0e1120" : "#ffffff",
      },
      text: {
        primary: dark ? "#e8eaf6" : "#0f0e1a",
        secondary: dark ? "#8b92b8" : "#6b7280",
      },
      divider: dark ? "rgba(99,102,241,0.18)" : "rgba(99,102,241,0.15)",
    },
    typography: {
      fontFamily: "var(--font-outfit), Outfit, sans-serif",
      button: { textTransform: "none", fontWeight: 600, letterSpacing: 0 },
    },
    shape: { borderRadius: 16 },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 999, paddingInline: 18, minHeight: 44 },
        },
      },
      MuiIconButton: {
        styleOverrides: { root: { borderRadius: 999 } },
      },
      MuiPaper: {
        styleOverrides: { root: { backgroundImage: "none" } },
      },
      MuiDialog: {
        styleOverrides: { paper: { backgroundImage: "none" } },
      },
      MuiChip: {
        styleOverrides: {
          root: { fontFamily: "var(--font-outfit), Outfit, sans-serif" },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: { textTransform: "none", fontWeight: 600, minHeight: 44 },
        },
      },
    },
  });
}
