import type { LineId } from "@/data/portfolio";

// Fixed shades: these bands look the same in light and dark, with readable text.
export const fields: Record<LineId, { background: string; color: string }> = {
  F: { background: "#d2311a", color: "#fff" },
  E: { background: "#0a5bd3", color: "#fff" },
  M: { background: "#7427b8", color: "#fff" },
  S: { background: "#f5b800", color: "#111214" },
  H: { background: "#5c5f67", color: "#fff" },
};

/** A full-width field in one line's color. */
export function Band({
  id,
  line,
  className = "",
  children,
}: {
  id: string;
  line: LineId;
  className?: string;
  children: React.ReactNode;
}) {
  const key = line.toLowerCase();
  return (
    <article
      id={id}
      className={className}
      style={{ ...fields[line], [`--band-${key}`]: fields[line].background } as React.CSSProperties}
    >
      {children}
    </article>
  );
}

export function Stack({ items }: { items: string[] }) {
  return (
    <ul aria-label="Built with" className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border-2 border-current px-3 py-0.5 text-[0.9375rem] font-medium"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
