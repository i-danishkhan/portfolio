import { ImageResponse } from "next/og";

export const cardSize = { width: 1200, height: 630 };

export function CardImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101113",
          color: "#ece8e1",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 3, color: "#d7a15a" }}>
          FULL-STACK DEVELOPER
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, lineHeight: 1.05 }}>Muhammad Danish Khan</div>
          <div style={{ marginTop: 24, fontSize: 30, color: "#b0aa9f", lineHeight: 1.35 }}>
            Web applications, from the interface through the API.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 24, color: "#b0aa9f" }}>Karachi, Pakistan</div>
      </div>
    ),
    { ...cardSize },
  );
}
