import AntDesign from "@expo/vector-icons/AntDesign";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useContext } from "react";
import { ThemeContext } from "../../theme/ThemeContext";
import AboutScreen from "../Screens/AboutScreen";
import HomeScreen from "../Screens/HomeScreen";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  const themeContext = useContext(ThemeContext);

  if (!themeContext) {
    return null;
  }

  const { colors } = themeContext;

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.card,
        },
        headerTitleStyle: {
          color: colors.title,
          fontSize: 18,
          fontWeight: "700",
        },
        headerTintColor: colors.title,
        sceneStyle: {
          backgroundColor: colors.background,
        },
        tabBarActiveTintColor: colors.tabActive,
        tabBarInactiveTintColor: colors.tabInactive,
        tabBarStyle: {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 62,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: "600",
        },
      }}
    >
      <Tab.Screen
        options={{
          title: "Profile",
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="user" size={size} color={color} />
          ),
        }}
        name="Home"
        component={HomeScreen}
      />
      <Tab.Screen
        options={{
          title: "About Us",
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="info" size={size} color={color} />
          ),
        }}
        name="About"
        component={AboutScreen}
      />
    </Tab.Navigator>
  );
}
