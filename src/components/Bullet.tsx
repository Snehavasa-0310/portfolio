import type { LineId } from "@/data/portfolio";

export const lineColor = (id: LineId) => `var(--${id.toLowerCase()})`;

const sizes = {
  sm: "size-6 text-sm",
  pick: "size-12 text-2xl lg:size-9 lg:text-xl",
  lg: "size-16 text-4xl sm:size-20 sm:text-5xl",
};

/** The round line badge. `invert` is for use on a band of the line's own color. */
export function Bullet({
  id,
  size = "sm",
  invert = false,
}: {
  id: LineId;
  size?: keyof typeof sizes;
  invert?: boolean;
}) {
  const letter = id === "S" ? "#111214" : "#fff";
  return (
    <span
      aria-hidden
      className={`inline-grid shrink-0 place-items-center rounded-full font-bold leading-none ${sizes[size]}`}
      style={
        invert
          ? { background: letter, color: `var(--band-${id.toLowerCase()}, ${lineColor(id)})` }
          : { background: lineColor(id), color: letter }
      }
    >
      {id}
    </span>
  );
}
