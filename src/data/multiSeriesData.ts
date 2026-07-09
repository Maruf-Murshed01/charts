export type MultiSeriesPoint = {
  month: number;
  online: number;
  retail: number;
};

export const MULTI_SERIES_DATA: MultiSeriesPoint[] = [
  { month: 0, online: 80, retail: 40 },
  { month: 1, online: 100, retail: 80 },
  { month: 2, online: 90, retail: 60 },
  { month: 3, online: 130, retail: 90 },
  { month: 4, online: 110, retail: 80 },
];
