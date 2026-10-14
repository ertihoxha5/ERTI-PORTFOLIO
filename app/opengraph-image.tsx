import { ImageResponse } from "next/og";

export const alt = "Erti Hoxha — Designing ideas into digital reality";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "#0F0E12",
        color: "#F7F5EF",
        padding: 72,
        justifyContent: "space-between",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, fontWeight: 700 }}>
        <div style={{ width: 14, height: 14, borderRadius: 7, background: "#58427C" }} />
        ERTI HOXHA
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 92,
          fontWeight: 700,
          letterSpacing: -4,
          lineHeight: 1,
        }}
      >
        <span>Designing ideas</span>
        <span>into digital</span>
        <span style={{ color: "#6C7653" }}>reality.</span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 22,
          color: "#BFAFD4",
          justifyContent: "space-between",
        }}
      >
        <span>DEVELOPER / DESIGNER / CREATOR</span>
        <span>Prishtina, Kosovo</span>
      </div>
    </div>,
    size,
  );
}
