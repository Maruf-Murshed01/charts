import { View } from "react-native";
import {
  VictoryChart,
  VictoryHistogram,
  VictoryAxis,
  VictoryTheme,
} from "@/charts/victory";
import { useChartDimensions } from "@/charts/useChartDimensions";
import { HISTOGRAM_DATA, type HistogramPoint } from "@/data/histogramData";
import { CHART_COLOR } from "@/charts/chartTheme";

type Props = { data?: HistogramPoint[] };

export function SalesHistogramChart({ data = HISTOGRAM_DATA }: Props) {
  const { chartWidth, chartHeight } = useChartDimensions();

  return (
    <View style={{ height: chartHeight, width: "100%" }}>
      <VictoryChart
        width={chartWidth}
        height={chartHeight}
        theme={VictoryTheme.clean}
        domainPadding={{ x: 20 }}
      >
        <VictoryAxis />
        <VictoryAxis dependentAxis />
        <VictoryHistogram
          data={data}
          x="value"
          bins={5}
          style={{ data: { fill: CHART_COLOR } }}
        />
      </VictoryChart>
    </View>
  );
}
