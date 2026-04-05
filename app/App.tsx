import { SafeAreaProvider } from "react-native-safe-area-context";
import { ThemeProvider } from "./context/ThemeContext";
import BottomTabs from "./Navigation/BottomTabs";

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <BottomTabs />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
