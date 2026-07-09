import { View, Text, StyleSheet } from "react-native";
import { CHART_LIST, type ChartCategory } from "@/charts/chartList";
import { CHART_HEIGHT } from "@/charts/chartTheme";

const CATEGORY_LABELS: Record<ChartCategory, string> = {
  cartesian: "Cartesian Charts",
  polar: "Polar Charts",
  composite: "Composite Charts",
};

export function ChartDashboard() {
  let lastCategory: ChartCategory | null = null;

  return (
    <View style={styles.container}>
      {CHART_LIST.map(({ id, label, category, component: ChartComponent }) => {
        const showCategoryHeader = category !== lastCategory;
        lastCategory = category;

        return (
          <View key={id}>
            {showCategoryHeader ? (
              <Text style={styles.categoryTitle}>{CATEGORY_LABELS[category]}</Text>
            ) : null}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{label}</Text>
              <View style={styles.chartContainer}>
                <ChartComponent />
              </View>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
    marginBottom: 16,
    marginTop: 8,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 12,
    color: "#374151",
  },
  chartContainer: {
    height: CHART_HEIGHT,
    width: "100%",
  },
});
