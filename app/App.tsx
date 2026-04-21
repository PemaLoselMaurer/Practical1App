import { StatusBar } from "expo-status-bar";
import { useContext } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeContext, ThemeProvider } from "../theme/ThemeContext";
import BottomTabs from "./Navigation/BottomTabs";

function AppContent() {
  const themeContext = useContext(ThemeContext);

  if (!themeContext) {
    return null;
  }

  const { isDarkTheme, colors } = themeContext;

  return (
    <>
      <StatusBar
        style={isDarkTheme ? "light" : "dark"}
        backgroundColor={colors.background}
      />
      <BottomTabs />
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
