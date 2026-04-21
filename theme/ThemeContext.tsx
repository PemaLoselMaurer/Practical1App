import * as SystemUI from "expo-system-ui";
import { createContext, ReactNode, useEffect, useMemo, useState } from "react";

export type ThemeColors = {
  background: string;
  card: string;
  border: string;
  title: string;
  text: string;
  listItem: string;
  button: string;
  buttonText: string;
  badgeBackground: string;
  badgeText: string;
  tabActive: string;
  tabInactive: string;
};

const lightColors: ThemeColors = {
  background: "#F9FAFB",
  card: "#FFFFFF",
  border: "#E5E7EB",
  title: "#111827",
  text: "#4B5563",
  listItem: "#F3F4F6",
  button: "#2563EB",
  buttonText: "#FFFFFF",
  badgeBackground: "#EEF2FF",
  badgeText: "#1D4ED8",
  tabActive: "#2563EB",
  tabInactive: "#6B7280",
};

const darkColors: ThemeColors = {
  background: "#111827",
  card: "#1F2937",
  border: "#374151",
  title: "#F9FAFB",
  text: "#D1D5DB",
  listItem: "#374151",
  button: "#10B981",
  buttonText: "#052E2B",
  badgeBackground: "#374151",
  badgeText: "#E5E7EB",
  tabActive: "#10B981",
  tabInactive: "#9CA3AF",
};

type ThemeContextValue = {
  isDarkTheme: boolean;
  colors: ThemeColors;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const activeColors = isDarkTheme ? darkColors : lightColors;

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(activeColors.background).catch(() => {
      // Ignore platform-specific failures (e.g. unsupported web environment).
    });
  }, [activeColors.background]);

  const value = useMemo(
    () => ({
      isDarkTheme,
      colors: activeColors,
      toggleTheme: () => setIsDarkTheme((previous) => !previous),
    }),
    [activeColors, isDarkTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
