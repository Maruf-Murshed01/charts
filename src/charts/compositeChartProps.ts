import { VictoryTheme } from "@/charts/victory";
import { CHART_HEIGHT } from "@/charts/chartTheme";

/** Matches month indices 0–4 in multi-series data; extends half a step each side per Victory docs. */
export const MONTH_X_DOMAIN: [number, number] = [-0.5, 4.5];

export const CHART_PADDING = {
  left: 72,
  right: 48,
  top: 24,
  bottom: 52,
};

/** Pixel padding; Victory docs use ~50 for grouped/stacked bars. */
export const COMPOSITE_DOMAIN_PADDING = { x: 50 };

export function getCompositeVictoryChartProps(chartWidth: number) {
  return {
    width: chartWidth,
    height: CHART_HEIGHT,
    theme: VictoryTheme.clean,
    padding: CHART_PADDING,
    domain: { x: MONTH_X_DOMAIN },
    domainPadding: COMPOSITE_DOMAIN_PADDING,
  };
}
