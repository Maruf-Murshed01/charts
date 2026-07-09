export type BoxPlotPoint = {
  x: string;
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
};

export const BOX_PLOT_DATA: BoxPlotPoint[] = [
  { x: "Q1", min: 80, q1: 100, median: 120, q3: 140, max: 160 },
  { x: "Q2", min: 90, q1: 110, median: 130, q3: 150, max: 175 },
  { x: "Q3", min: 85, q1: 105, median: 125, q3: 145, max: 165 },
  { x: "Q4", min: 95, q1: 115, median: 135, q3: 155, max: 180 },
];
