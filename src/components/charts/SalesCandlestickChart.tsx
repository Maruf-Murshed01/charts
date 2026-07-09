import { View } from "react-native";
import {
  VictoryChart,
  VictoryCandlestick,
  VictoryAxis,
  VictoryTheme,
} from "@/charts/victory";
import { useChartDimensions } from "@/charts/useChartDimensions";
import {
  CANDLESTICK_DATA,
  type CandlestickPoint,
} from "@/data/candlestickData";

type Props = { data?: CandlestickPoint[] };

export function SalesCandlestickChart({ data = CANDLESTICK_DATA }: Props) {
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
        <VictoryCandlestick
          data={data}
          x="date"
          open="open"
          high="high"
          low="low"
          close="close"
          candleColors={{ positive: "#10b981", negative: "#ef4444" }}
        />
      </VictoryChart>
    </View>
  );
}
