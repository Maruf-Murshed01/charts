import { View } from "react-native";
import {
  VictoryChart,
  VictoryErrorBar,
  VictoryScatter,
  VictoryAxis,
  VictoryTheme,
} from "@/charts/victory";
import { useChartDimensions } from "@/charts/useChartDimensions";
import { ERROR_BAR_DATA, type ErrorBarPoint } from "@/data/errorBarData";
import { CHART_COLOR, SCATTER_COLOR } from "@/charts/chartTheme";

type Props = { data?: ErrorBarPoint[] };

export function SalesErrorBarChart({ data = ERROR_BAR_DATA }: Props) {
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
        <VictoryScatter
          data={data}
          x="x"
          y="y"
          size={5}
          style={{ data: { fill: SCATTER_COLOR } }}
        />
        <VictoryErrorBar
          data={data}
          x="x"
          y="y"
          errorY="error"
          style={{ data: { stroke: CHART_COLOR, strokeWidth: 2 } }}
        />
      </VictoryChart>
    </View>
  );
}
