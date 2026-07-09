import { View } from "react-native";
import {
  VictoryChart,
  VictoryStack,
  VictoryArea,
  VictoryAxis,
} from "@/charts/victory";
import { getCompositeVictoryChartProps } from "@/charts/compositeChartProps";
import { useChartDimensions } from "@/charts/useChartDimensions";
import {
  MULTI_SERIES_DATA,
  type MultiSeriesPoint,
} from "@/data/multiSeriesData";
import {
  AREA_FILL,
  AREA_FILL_SECONDARY,
  CHART_COLOR,
  LINE_CHART_COLOR,
  MONTH_LABELS,
} from "@/charts/chartTheme";

type Props = { data?: MultiSeriesPoint[] };

export function StackedAreaChart({ data = MULTI_SERIES_DATA }: Props) {
  const { chartWidth, chartHeight } = useChartDimensions();

  return (
    <View style={{ height: chartHeight, width: "100%" }}>
      <VictoryChart {...getCompositeVictoryChartProps(chartWidth)}>
        <VictoryAxis tickFormat={(t: number) => MONTH_LABELS[t] ?? String(t)} />
        <VictoryAxis dependentAxis />
        <VictoryStack domainPadding={{ x: 50 }}>
          <VictoryArea
            data={data}
            x="month"
            y="online"
            interpolation="monotoneX"
            style={{
              data: {
                fill: AREA_FILL,
                stroke: CHART_COLOR,
                strokeWidth: 1,
              },
            }}
          />
          <VictoryArea
            data={data}
            x="month"
            y="retail"
            interpolation="monotoneX"
            style={{
              data: {
                fill: AREA_FILL_SECONDARY,
                stroke: LINE_CHART_COLOR,
                strokeWidth: 1,
              },
            }}
          />
        </VictoryStack>
      </VictoryChart>
    </View>
  );
}
