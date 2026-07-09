import { View } from "react-native";
import {
  VictoryChart,
  VictoryStack,
  VictoryBar,
  VictoryAxis,
} from "@/charts/victory";
import { getCompositeVictoryChartProps } from "@/charts/compositeChartProps";
import { useChartDimensions } from "@/charts/useChartDimensions";
import {
  MULTI_SERIES_DATA,
  type MultiSeriesPoint,
} from "@/data/multiSeriesData";
import { COLOR_SCALE, MONTH_LABELS } from "@/charts/chartTheme";

type Props = { data?: MultiSeriesPoint[] };

export function StackedBarChart({ data = MULTI_SERIES_DATA }: Props) {
  const { chartWidth, chartHeight } = useChartDimensions();

  return (
    <View style={{ height: chartHeight, width: "100%" }}>
      <VictoryChart {...getCompositeVictoryChartProps(chartWidth)}>
        <VictoryAxis tickFormat={(t: number) => MONTH_LABELS[t] ?? String(t)} />
        <VictoryAxis dependentAxis />
        <VictoryStack colorScale={COLOR_SCALE} domainPadding={{ x: 50 }}>
          <VictoryBar
            data={data}
            x="month"
            y="online"
            alignment="middle"
            barWidth={18}
          />
          <VictoryBar
            data={data}
            x="month"
            y="retail"
            alignment="middle"
            barWidth={18}
          />
        </VictoryStack>
      </VictoryChart>
    </View>
  );
}
