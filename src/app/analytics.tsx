import { ScrollView, Text, StyleSheet } from "react-native";
import { ChartDashboard } from "@/components/charts/ChartDashboard";

export default function Analytics() {
  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>Sales Analytics</Text>
      <Text style={styles.subtitle}>Full chart gallery</Text>
      <ChartDashboard />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    paddingBottom: 48,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 8,
    textAlign: "center",
    color: "#111",
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 24,
    textAlign: "center",
    color: "#666",
  },
});
