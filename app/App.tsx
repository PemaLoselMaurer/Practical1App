import { SafeAreaProvider } from "react-native-safe-area-context";
import BottomTabs from "./Navigation/BottomTabs";
import { ThemeProvider } from "./theme/ThemeContext";

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <BottomTabs />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
