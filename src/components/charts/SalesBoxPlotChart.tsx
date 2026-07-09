import { View } from "react-native";
import {
  VictoryChart,
  VictoryBoxPlot,
  VictoryAxis,
  VictoryTheme,
} from "@/charts/victory";
import { useChartDimensions } from "@/charts/useChartDimensions";
import { BOX_PLOT_DATA, type BoxPlotPoint } from "@/data/boxPlotData";
import { CHART_COLOR } from "@/charts/chartTheme";

type Props = { data?: BoxPlotPoint[] };

export function SalesBoxPlotChart({ data = BOX_PLOT_DATA }: Props) {
  const { chartWidth, chartHeight } = useChartDimensions();

  return (
    <View style={{ height: chartHeight, width: "100%" }}>
      <VictoryChart
        width={chartWidth}
        height={chartHeight}
        theme={VictoryTheme.clean}
        domainPadding={{ x: 30 }}
      >
        <VictoryAxis />
        <VictoryAxis dependentAxis />
        <VictoryBoxPlot
          data={data}
          x="x"
          min="min"
          q1="q1"
          median="median"
          q3="q3"
          max="max"
          style={{
            boxes: { fill: CHART_COLOR, opacity: 0.6 },
            whiskers: { stroke: CHART_COLOR, strokeWidth: 2 },
            median: { stroke: "#111", strokeWidth: 2 },
          }}
        />
      </VictoryChart>
    </View>
  );
}
