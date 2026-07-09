import { View } from "react-native";
import {
  VictoryChart,
  VictoryVoronoi,
  VictoryScatter,
  VictoryAxis,
  VictoryTheme,
} from "@/charts/victory";
import { useChartDimensions } from "@/charts/useChartDimensions";
import { SALES_DATA, type SalesPoint } from "@/data/salesData";
import { MONTH_LABELS, SCATTER_COLOR } from "@/charts/chartTheme";

type Props = { data?: SalesPoint[] };

export function SalesVoronoiChart({ data = SALES_DATA }: Props) {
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
        <VictoryVoronoi
          data={data}
          x="month"
          y="sales"
          labels={({ datum }: { datum: SalesPoint }) => `${datum.sales}`}
          style={{
            labels: { fontSize: 10, fill: "#374151" },
          }}
        />
        <VictoryScatter
          data={data}
          x="month"
          y="sales"
          size={5}
          style={{ data: { fill: SCATTER_COLOR } }}
        />
      </VictoryChart>
    </View>
  );
}
