import { View } from "react-native";
import { VictoryPie, VictoryTheme } from "@/charts/victory";
import { useChartDimensions } from "@/charts/useChartDimensions";
import { CATEGORY_DATA, type CategoryPoint } from "@/data/categoryData";
import { COLOR_SCALE } from "@/charts/chartTheme";

type Props = { data?: CategoryPoint[] };

export function CategoryPieChart({ data = CATEGORY_DATA }: Props) {
  const { chartWidth, chartHeight } = useChartDimensions();
  const radius = Math.min(chartWidth, chartHeight) / 2 - 40;

  return (
    <View style={{ height: chartHeight, width: "100%", alignItems: "center" }}>
      <VictoryPie
        width={chartWidth}
        height={chartHeight}
        theme={VictoryTheme.clean}
        data={data}
        x="category"
        y="value"
        colorScale={COLOR_SCALE}
        radius={radius}
        innerRadius={0}
        padAngle={2}
        labelRadius={radius + 16}
        labels={({ datum }: { datum: CategoryPoint }) =>
          `${datum.category}\n${datum.value}%`
        }
        style={{
          labels: { fontSize: 10, fill: "#374151", textAnchor: "middle" },
        }}
      />
    </View>
  );
}
