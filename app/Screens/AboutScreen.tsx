import { useContext } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from "react-native";

import { ThemeContext } from "../../theme/ThemeContext";

const ABOUT_ITEMS = [
  { id: "1", title: "Username", value: "Pema Losel Maurer" },
  { id: "2", title: "Hobbies", value: "Coding, reading, basketball" },
  { id: "3", title: "Goal", value: "Build useful mobile apps" },
];

export default function AboutScreen() {
  const themeContext = useContext(ThemeContext);
  const { width } = useWindowDimensions();

  if (!themeContext) {
    return null;
  }

  const { isDarkTheme, colors, toggleTheme } = themeContext;
  const isTablet = width >= 600;
  const isDesktop = width >= 900;
  const contentMaxWidth = isDesktop ? 980 : isTablet ? 760 : 560;
  const horizontalPadding = isTablet ? 24 : 16;
  const cardPadding = isTablet ? 20 : 14;
  const titleSize = isTablet ? 32 : 26;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ScrollView
        style={[styles.scrollView, { backgroundColor: colors.background }]}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingHorizontal: horizontalPadding },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.screen,
            { backgroundColor: colors.background, maxWidth: contentMaxWidth },
          ]}
        >
          <View
            style={[
              styles.heroCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
                padding: cardPadding,
              },
            ]}
          >
            <Text style={[styles.eyebrow, { color: colors.text }]}>About</Text>
            <Text
              style={[
                styles.title,
                { color: colors.title, fontSize: titleSize },
              ]}
            >
              Who I am
            </Text>
            <Text style={[styles.body, { color: colors.text }]}>
              A short summary of profile information and personal background.
            </Text>
          </View>

          <View
            style={[styles.sectionsRow, isDesktop && styles.sectionsRowDesktop]}
          >
            <View
              style={[
                styles.detailsCard,
                isDesktop && styles.halfCard,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  padding: cardPadding,
                },
              ]}
            >
              <Text style={[styles.listHeader, { color: colors.title }]}>
                Profile Details
              </Text>
              <View style={styles.listContent}>
                {ABOUT_ITEMS.map((item, index) => (
                  <View
                    key={item.id}
                    style={[
                      styles.listItem,
                      { backgroundColor: colors.listItem },
                      index > 0 && styles.listItemSpacing,
                    ]}
                  >
                    <Text style={[styles.listTitle, { color: colors.text }]}>
                      {item.title}
                    </Text>
                    <Text style={[styles.listValue, { color: colors.title }]}>
                      {item.value}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View
              style={[
                styles.actionCard,
                isDesktop && styles.halfCard,
                isDesktop && styles.actionCardDesktop,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  padding: cardPadding,
                },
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
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    width: "100%",
  },
  scrollContent: {
    width: "100%",
    alignItems: "center",
    paddingBottom: 24,
  },
  screen: {
    width: "100%",
    backgroundColor: "#F9FAFB",
    paddingTop: 16,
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
  sectionsRow: {
    width: "100%",
  },
  sectionsRowDesktop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  halfCard: {
    width: "48.8%",
  },
  actionCardDesktop: {
    marginTop: 0,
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
  listItemSpacing: {
    marginTop: 8,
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
