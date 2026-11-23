export type chart_point = { year: string; value: number; label: string };
export type chart_tick = { value: number; label: string };

type anchor = "start" | "middle" | "end";

export type curve_mark = {
  x: number;
  y: number;
  year: string;
  label: string;
  anchor: anchor;
};

export type curve = {
  line: string;
  area: string;
  marks: curve_mark[];
  grid: { y: number; label: string }[];
};

const anchor_of = (index: number, count: number): anchor => {
  if (index === 0) return "start";
  return index === count - 1 ? "end" : "middle";
};

export const growth_curve = (
  points: [chart_point, chart_point, ...chart_point[]],
  ticks: [chart_tick, chart_tick, ...chart_tick[]],
): curve => {
  const bottom = ticks[0].value;
  const top = ticks[ticks.length - 1]?.value ?? bottom;
  const height_of = (value: number) => ((top - value) / (top - bottom)) * 100;
  const marks = points.map((point, index) => ({
    x: (index / (points.length - 1)) * 100,
    y: height_of(point.value),
    year: point.year,
    label: point.label,
    anchor: anchor_of(index, points.length),
  }));
  const line = marks.map(({ x, y }) => `${x},${y}`).join(" ");
  return {
    line,
    area: `0,100 ${line} 100,100`,
    marks,
    grid: ticks.map(({ value, label }) => ({ y: height_of(value), label })),
  };
};
