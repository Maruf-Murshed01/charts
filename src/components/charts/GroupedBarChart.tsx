import { View } from "react-native";
import {
  VictoryChart,
  VictoryGroup,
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

export function GroupedBarChart({ data = MULTI_SERIES_DATA }: Props) {
  const { chartWidth, chartHeight } = useChartDimensions();

  return (
    <View style={{ height: chartHeight, width: "100%" }}>
      <VictoryChart {...getCompositeVictoryChartProps(chartWidth)}>
        <VictoryAxis tickFormat={(t: number) => MONTH_LABELS[t] ?? String(t)} />
        <VictoryAxis dependentAxis />
        <VictoryGroup
          offset={15}
          domainPadding={{ x: 50 }}
          colorScale={COLOR_SCALE}
          style={{ data: { width: 12 } }}
        >
          <VictoryBar
            data={data}
            x="month"
            y="online"
            alignment="middle"
          />
          <VictoryBar
            data={data}
            x="month"
            y="retail"
            alignment="middle"
          />
        </VictoryGroup>
      </VictoryChart>
    </View>
  );
}
