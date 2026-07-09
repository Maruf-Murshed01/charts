import { useWindowDimensions } from "react-native";
import { CHART_HEIGHT } from "@/charts/chartTheme";

export function useChartDimensions(padding = 48, maxWidth = 600) {
  const { width } = useWindowDimensions();
  return {
    chartWidth: Math.min(width - padding, maxWidth),
    chartHeight: CHART_HEIGHT,
  };
}
