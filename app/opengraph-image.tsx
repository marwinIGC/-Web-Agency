import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Premium web development agency in Kuwait";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background:
            "radial-gradient(circle at top left, rgba(131,229,255,0.18), transparent 26%), radial-gradient(circle at top right, rgba(202,161,255,0.22), transparent 28%), linear-gradient(180deg, #060816 0%, #0a1021 100%)",
          color: "white",
          padding: 64,
          alignItems: "stretch",
          justifyContent: "space-between",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "62%",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#83e5ff",
            }}
          >
            Kuwait Web Development
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ fontSize: 72, lineHeight: 1.04, fontWeight: 700 }}>
              Premium websites built to look sharper and convert better.
            </div>
            <div style={{ fontSize: 28, lineHeight: 1.5, color: "#ccd3e6" }}>
              Business websites, booking systems, redesigns, and admin
              dashboards for ambitious Kuwait businesses.
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: "30%",
            borderRadius: 36,
            border: "1px solid rgba(255,255,255,0.12)",
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))",
            padding: 28,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              width: "100%",
              borderRadius: 28,
              padding: 24,
              background: "rgba(6, 10, 22, 0.8)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div
              style={{
                width: 120,
                height: 12,
                borderRadius: 999,
                background: "rgba(131,229,255,0.72)",
              }}
            />
            <div
              style={{
                height: 160,
                borderRadius: 24,
                background: "rgba(255,255,255,0.06)",
              }}
            />
            <div
              style={{
                display: "flex",
                gap: 12,
              }}
            >
              <div
                style={{
                  height: 100,
                  flex: 1,
                  borderRadius: 20,
                  background: "rgba(255,255,255,0.06)",
                }}
              />
              <div
                style={{
                  height: 100,
                  flex: 1,
                  borderRadius: 20,
                  background: "rgba(255,255,255,0.06)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
