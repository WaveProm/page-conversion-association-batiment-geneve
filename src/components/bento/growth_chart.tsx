import {
  type chart_point,
  type chart_tick,
  growth_curve,
} from "@/lib/growth_curve";

type growth_chart_props = {
  label: string;
  points: [chart_point, chart_point, ...chart_point[]];
  ticks: [chart_tick, chart_tick, ...chart_tick[]];
};

const fill_id = "growth-fill";

export const GrowthChart = ({ label, points, ticks }: growth_chart_props) => {
  const { line, area, marks, grid } = growth_curve(points, ticks);
  return (
    <svg
      role="img"
      aria-label={label}
      className="mt-10 mb-8 block h-40 w-[calc(100%-3.5rem)] overflow-visible fill-muted text-xs font-light tracking-tight sm:h-48"
    >
      <g className="stroke-line">
        {grid.map(({ y, label: tick }) => (
          <line key={tick} x1="0" x2="100%" y1={`${y}%`} y2={`${y}%`} />
        ))}
        {marks.map(({ x, year }) => (
          <line key={year} x1={`${x}%`} x2={`${x}%`} y1="0" y2="100%" />
        ))}
      </g>
      <svg
        aria-hidden="true"
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        overflow="visible"
      >
        <defs>
          <linearGradient id={fill_id} x1="0" x2="0" y1="0" y2="1">
            <stop
              offset="0"
              stopOpacity="0.3"
              className="[stop-color:var(--color-chart)]"
            />
            <stop
              offset="1"
              stopOpacity="0"
              className="[stop-color:var(--color-chart)]"
            />
          </linearGradient>
        </defs>
        <polygon points={area} fill={`url(#${fill_id})`} />
        <polyline
          points={line}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="fill-none stroke-chart stroke-2"
        />
      </svg>
      {marks.map(({ x, y, year }) => (
        <circle
          key={year}
          cx={`${x}%`}
          cy={`${y}%`}
          r="4"
          className="fill-page stroke-chart stroke-2"
        />
      ))}
      {marks.map(({ x, y, year, label: value, anchor }) => (
        <text
          key={year}
          x={`${x}%`}
          y={`${y}%`}
          dy="-1em"
          textAnchor={anchor}
          className="fill-ink text-label font-medium tabular-nums"
        >
          {value}
        </text>
      ))}
      {grid.map(({ y, label: tick }) => (
        <text key={tick} x="100%" y={`${y}%`} dx="10" dy="0.35em">
          {tick}
        </text>
      ))}
      {marks.map(({ x, year, anchor }) => (
        <text key={year} x={`${x}%`} y="100%" dy="1.6em" textAnchor={anchor}>
          {year}
        </text>
      ))}
    </svg>
  );
};
