import type { ComponentType } from "react";
import { SalesBarChart } from "@/components/charts/SalesBarChart";
import { SalesLineChart } from "@/components/charts/SalesLineChart";
import { SalesAreaChart } from "@/components/charts/SalesAreaChart";
import { SalesScatterChart } from "@/components/charts/SalesScatterChart";
import { SalesHistogramChart } from "@/components/charts/SalesHistogramChart";
import { SalesCandlestickChart } from "@/components/charts/SalesCandlestickChart";
import { SalesErrorBarChart } from "@/components/charts/SalesErrorBarChart";
import { SalesBoxPlotChart } from "@/components/charts/SalesBoxPlotChart";
import { CategoryPieChart } from "@/components/charts/CategoryPieChart";
import { SalesVoronoiChart } from "@/components/charts/SalesVoronoiChart";
import { SalesBrushLineChart } from "@/components/charts/SalesBrushLineChart";
import { StackedBarChart } from "@/components/charts/StackedBarChart";
import { StackedAreaChart } from "@/components/charts/StackedAreaChart";
import { GroupedBarChart } from "@/components/charts/GroupedBarChart";
import { ComboChart } from "@/components/charts/ComboChart";

export type ChartCategory = "cartesian" | "polar" | "composite";

export type ChartItem = {
  id: string;
  label: string;
  category: ChartCategory;
  component: ComponentType;
};

export const CHART_LIST: ChartItem[] = [
  { id: "bar", label: "Bar Chart", category: "cartesian", component: SalesBarChart },
  { id: "line", label: "Line Chart", category: "cartesian", component: SalesLineChart },
  { id: "pie", label: "Pie Chart", category: "polar", component: CategoryPieChart },
  { id: "area", label: "Area Chart", category: "cartesian", component: SalesAreaChart },
  { id: "scatter", label: "Scatter Chart", category: "cartesian", component: SalesScatterChart },
  { id: "histogram", label: "Histogram", category: "cartesian", component: SalesHistogramChart },
  { id: "candlestick", label: "Candlestick Chart", category: "cartesian", component: SalesCandlestickChart },
  { id: "error-bar", label: "Error Bar Chart", category: "cartesian", component: SalesErrorBarChart },
  { id: "box-plot", label: "Box Plot", category: "cartesian", component: SalesBoxPlotChart },
  { id: "voronoi", label: "Voronoi Chart", category: "cartesian", component: SalesVoronoiChart },
  { id: "brush-line", label: "Brush Line Chart", category: "cartesian", component: SalesBrushLineChart },
  { id: "stacked-bar", label: "Stacked Bar Chart", category: "composite", component: StackedBarChart },
  { id: "stacked-area", label: "Stacked Area Chart", category: "composite", component: StackedAreaChart },
  { id: "grouped-bar", label: "Grouped Bar Chart", category: "composite", component: GroupedBarChart },
  { id: "combo", label: "Combo Chart", category: "composite", component: ComboChart },
];
