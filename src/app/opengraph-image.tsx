import { ImageResponse } from "next/og";
import { person } from "@/data/portfolio";

export const alt = `${person.name}, ${person.role.toLowerCase()}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = ["#d2311a", "#0a5bd3", "#7427b8", "#f5b800"];

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#111214",
        color: "#fff",
        paddingTop: 80,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", paddingLeft: 80 }}>
        <div style={{ fontSize: 128, letterSpacing: -5 }}>{person.name}</div>
        <div style={{ fontSize: 46, color: "#c9cbd0" }}>{person.role}</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", paddingBottom: 70 }}>
        {colors.map((c, i) => (
          <div key={c} style={{ display: "flex", alignItems: "center", height: 44 }}>
            <div style={{ width: 420 + i * 210, height: 24, background: c }} />
            <div
              style={{
                width: 44,
                height: 44,
                marginLeft: -22,
                borderRadius: 22,
                background: "#fff",
                border: `10px solid ${c}`,
              }}
            />
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
