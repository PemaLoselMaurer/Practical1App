import { useContext } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ThemeContext } from "../context/ThemeContext";

const ABOUT_ITEMS = [
  { id: "1", title: "Username", value: "Pema Losel Maurer" },
  { id: "2", title: "Hobbies", value: "Coding, reading, basketball" },
  { id: "3", title: "Goal", value: "Build useful mobile apps" },
];

export default function AboutScreen() {
  const themeContext = useContext(ThemeContext);

  if (!themeContext) {
    return null;
  }

  const { isDarkTheme, colors, toggleTheme } = themeContext;

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.background }]}
      edges={["top"]}
    >
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        <View
          style={[
            styles.heroCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.eyebrow, { color: colors.text }]}>About</Text>
          <Text style={[styles.title, { color: colors.title }]}>Who I am</Text>
          <Text style={[styles.body, { color: colors.text }]}>
            A short summary of profile information and personal background.
          </Text>
        </View>

        <View
          style={[
            styles.detailsCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <FlatList
            data={ABOUT_ITEMS}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View
                style={[styles.listItem, { backgroundColor: colors.listItem }]}
              >
                <Text style={[styles.listTitle, { color: colors.text }]}>
                  {item.title}
                </Text>
                <Text style={[styles.listValue, { color: colors.title }]}>
                  {item.value}
                </Text>
              </View>
            )}
            ItemSeparatorComponent={() => <View style={styles.separator} />}
            ListHeaderComponent={
              <Text style={[styles.listHeader, { color: colors.title }]}>
                Profile Details
              </Text>
            }
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </View>

        <View
          style={[
            styles.actionCard,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.actionTitle, { color: colors.title }]}>
            Theme Switcher
          </Text>
          <Text style={[styles.actionBody, { color: colors.text }]}>
            Choose a theme.
          </Text>
          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.button }]}
            onPress={toggleTheme}
          >
            <Text style={[styles.buttonText, { color: colors.buttonText }]}>
              Switch to {isDarkTheme ? "Light" : "Dark"} Theme
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  screen: {
    flex: 1,
    width: "100%",
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  heroCard: {
    width: "100%",
    borderRadius: 16,
    padding: 20,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  detailsCard: {
    flex: 1,
    width: "100%",
    borderRadius: 16,
    marginTop: 12,
    padding: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  actionCard: {
    width: "100%",
    borderRadius: 16,
    marginTop: 12,
    padding: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  eyebrow: {
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  title: {
    color: "#111827",
    fontSize: 26,
    fontWeight: "700",
    marginTop: 4,
  },
  body: {
    color: "#4B5563",
    fontSize: 15,
    fontWeight: "400",
    marginTop: 8,
    lineHeight: 22,
  },
  listContent: {
    paddingVertical: 2,
  },
  listHeader: {
    color: "#374151",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 10,
  },
  listItem: {
    backgroundColor: "#F3F4F6",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  listTitle: {
    color: "#6B7280",
    fontSize: 12,
    fontWeight: "600",
  },
  listValue: {
    color: "#111827",
    fontSize: 15,
    fontWeight: "500",
    marginTop: 3,
  },
  separator: {
    height: 8,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  actionBody: {
    marginTop: 4,
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    backgroundColor: "#2563EB",
    borderRadius: 10,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
