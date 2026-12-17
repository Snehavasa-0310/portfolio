import { ImageResponse } from "next/og";
import { person } from "@/data/portfolio";

export const alt = `${person.name}, ${person.role.toLowerCase()}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(100deg, #1b3568, #11192c 50%, #4a2030)",
        color: "#ffffff",
      }}
    >
      <div style={{ fontSize: 44, color: "#b9c2d6" }}>{person.role}</div>
      <div style={{ fontSize: 150, letterSpacing: -7 }}>{person.name}</div>
    </div>,
    size,
  );
}
