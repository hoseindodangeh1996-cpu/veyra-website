import { ImageResponse } from "next/og";
import { locales } from "@/i18n/config";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export const alt = "VEYRA — We Build Brands.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0b0b0c", padding: 80, color: "#f1ede6" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <path d="M4 5 L16 27 L28 5" fill="none" stroke="#f1ede6" strokeWidth="3" />
            <path d="M11 5 L16 14 L21 5" fill="none" stroke="#ff5a1f" strokeWidth="3" />
          </svg>
          <div style={{ fontSize: 36, letterSpacing: 10, fontWeight: 700 }}>VEYRA</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 128, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>
            We Build <span style={{ color: "#ff5a1f", marginLeft: 28 }}>Brands.</span>
          </div>
          <div style={{ marginTop: 30, fontSize: 26, letterSpacing: 6, color: "#8d877e" }}>CREATIVE · DIGITAL · TECHNOLOGY · GROWTH</div>
        </div>
      </div>
    ),
    size,
  );
}
