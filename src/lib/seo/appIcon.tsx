import { ImageResponse } from "next/og";

export function renderAppIcon(size: number) {
  const bar = Math.round(size * 0.12);
  const gap = Math.round(size * 0.08);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "center",
          gap,
          background: "#1a1f2c",
          paddingBottom: Math.round(size * 0.22),
        }}
      >
        <div style={{ width: bar, height: Math.round(size * 0.28), background: "#0d7377", borderRadius: 4 }} />
        <div style={{ width: bar, height: Math.round(size * 0.5), background: "#b8870f", borderRadius: 4 }} />
        <div style={{ width: bar, height: Math.round(size * 0.38), background: "#0d7377", borderRadius: 4 }} />
      </div>
    ),
    { width: size, height: size },
  );
}
