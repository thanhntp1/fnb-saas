import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Fudy — Bán đồ ăn dễ dàng";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          background:
            "linear-gradient(135deg, #ff6b35 0%, #f7931e 60%, #f7c548 100%)",
          padding: "80px",
          color: "white",
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 32,
            fontWeight: 800,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "white",
              color: "#ff6b35",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
            }}
          >
            🍜
          </div>
          <span>Fudy</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            marginTop: 80,
            maxWidth: 940,
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            Tạo web Bán hàng F&amp;B đồng bộ Kiot Việt cực dễ
          </div>
          <div
            style={{
              fontSize: 28,
              fontWeight: 500,
              color: "rgba(255,255,255,0.92)",
              maxWidth: 900,
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            Đồng bộ KiotViet 2 chiều · Affiliate KOL/KOC · 30 phút onboarding.
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            bottom: 64,
            left: 80,
            right: 80,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            fontWeight: 600,
          }}
        >
          <span>fudy.app</span>
          <span
            style={{
              background: "white",
              color: "#ff6b35",
              padding: "12px 24px",
              borderRadius: 999,
            }}
          >
            📝 Đăng ký whitelist
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
