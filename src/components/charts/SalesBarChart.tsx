import { View } from "react-native";
import {
  VictoryChart,
  VictoryBar,
  VictoryAxis,
  VictoryTheme,
} from "@/charts/victory";
import { useChartDimensions } from "@/charts/useChartDimensions";
import { SALES_DATA, type SalesPoint } from "@/data/salesData";
import { CHART_COLOR, MONTH_LABELS } from "@/charts/chartTheme";

type Props = { data?: SalesPoint[] };

export function SalesBarChart({ data = SALES_DATA }: Props) {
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
        <VictoryBar
          data={data}
          x="month"
          y="sales"
          style={{ data: { fill: CHART_COLOR } }}
          cornerRadius={{ top: 6 }}
        />
      </VictoryChart>
    </View>
  );
}
