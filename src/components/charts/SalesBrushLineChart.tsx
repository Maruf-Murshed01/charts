import { View } from "react-native";
import {
  VictoryChart,
  VictoryBrushLine,
  VictoryLine,
  VictoryAxis,
  VictoryTheme,
} from "@/charts/victory";
import { useChartDimensions } from "@/charts/useChartDimensions";
import { SALES_DATA, type SalesPoint } from "@/data/salesData";
import { LINE_CHART_COLOR, MONTH_LABELS } from "@/charts/chartTheme";

type Props = { data?: SalesPoint[] };

export function SalesBrushLineChart({ data = SALES_DATA }: Props) {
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
        <VictoryAxis dependentAxis />
        <VictoryLine
          data={data}
          x="month"
          y="sales"
          style={{
            data: { stroke: LINE_CHART_COLOR, strokeWidth: 3 },
          }}
          interpolation="monotoneX"
        />
        <VictoryBrushLine brushWidth={chartWidth} dimension="x" />
      </VictoryChart>
    </View>
  );
}
