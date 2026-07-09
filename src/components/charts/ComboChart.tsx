import { View } from "react-native";
import {
  VictoryChart,
  VictoryGroup,
  VictoryBar,
  VictoryLine,
  VictoryAxis,
} from "@/charts/victory";
import { getCompositeVictoryChartProps } from "@/charts/compositeChartProps";
import { useChartDimensions } from "@/charts/useChartDimensions";
import { SALES_DATA, type SalesPoint } from "@/data/salesData";
import {
  MULTI_SERIES_DATA,
  type MultiSeriesPoint,
} from "@/data/multiSeriesData";
import { CHART_COLOR, LINE_CHART_COLOR, MONTH_LABELS } from "@/charts/chartTheme";

type Props = {
  barData?: MultiSeriesPoint[];
  lineData?: SalesPoint[];
};

export function ComboChart({
  barData = MULTI_SERIES_DATA,
  lineData = SALES_DATA,
}: Props) {
  const { chartWidth, chartHeight } = useChartDimensions();

  return (
    <View style={{ height: chartHeight, width: "100%" }}>
      <VictoryChart {...getCompositeVictoryChartProps(chartWidth)}>
        <VictoryAxis tickFormat={(t: number) => MONTH_LABELS[t] ?? String(t)} />
        <VictoryAxis dependentAxis />
        <VictoryGroup offset={15} domainPadding={{ x: 50 }}>
          <VictoryBar
            data={barData}
            x="month"
            y="online"
            alignment="middle"
            barWidth={14}
            style={{ data: { fill: CHART_COLOR, opacity: 0.7 } }}
          />
        </VictoryGroup>
        <VictoryLine
          data={lineData}
          x="month"
          y="sales"
          style={{
            data: { stroke: LINE_CHART_COLOR, strokeWidth: 3 },
          }}
          interpolation="monotoneX"
        />
      </VictoryChart>
    </View>
  );
}
