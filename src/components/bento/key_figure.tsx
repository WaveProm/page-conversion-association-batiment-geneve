import { cn } from "@/lib/utils";
import { Card } from "./bento";

type key_figure_props = {
  figure: string;
  label: string;
  source?: string;
  tone?: "gain" | "ink";
};

export const KeyFigure = ({
  figure,
  label,
  source,
  tone = "gain",
}: key_figure_props) => (
  <Card className="@container flex flex-col p-5 sm:p-6">
    <p
      className={cn(
        "text-display leading-none font-extralight tracking-tight tabular-nums",
        tone === "gain" ? "text-gain-bright" : "text-ink",
      )}
    >
      {figure}
    </p>
    <p className="mt-3 text-body leading-snug">{label}</p>
    {source !== undefined && (
      <p className="mt-4 border-t border-line-low pt-3 text-xs leading-relaxed text-muted">
        {source}
      </p>
    )}
  </Card>
);
