import { View } from "react-native";
import {
  VictoryChart,
  VictoryArea,
  VictoryAxis,
  VictoryTheme,
} from "@/charts/victory";
import { useChartDimensions } from "@/charts/useChartDimensions";
import { SALES_DATA, type SalesPoint } from "@/data/salesData";
import { AREA_FILL, CHART_COLOR, MONTH_LABELS } from "@/charts/chartTheme";

type Props = { data?: SalesPoint[] };

export function SalesAreaChart({ data = SALES_DATA }: Props) {
  const { chartWidth, chartHeight } = useChartDimensions();

  return (
    <View style={{ height: chartHeight, width: "100%" }}>
      <VictoryChart
        width={chartWidth}
        height={chartHeight}
        theme={VictoryTheme.clean}
        domainPadding={{ x: 20 }}
      >
        <VictoryAxis tickFormat={(t: number) => MONTH_LABELS[t] ?? String(t)} />
        <VictoryArea
          data={data}
          x="month"
          y="sales"
          interpolation="monotoneX"
          style={{
            data: { fill: AREA_FILL, stroke: CHART_COLOR, strokeWidth: 2 },
          }}
        />
      </VictoryChart>
    </View>
  );
}
