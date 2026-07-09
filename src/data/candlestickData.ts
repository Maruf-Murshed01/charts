export type CandlestickPoint = {
  date: number;
  open: number;
  high: number;
  low: number;
  close: number;
};

export const CANDLESTICK_DATA: CandlestickPoint[] = [
  { date: 1, open: 100, high: 115, low: 95, close: 110 },
  { date: 2, open: 110, high: 120, low: 105, close: 108 },
  { date: 3, open: 108, high: 125, low: 102, close: 122 },
  { date: 4, open: 122, high: 128, low: 115, close: 118 },
  { date: 5, open: 118, high: 130, low: 112, close: 126 },
];
