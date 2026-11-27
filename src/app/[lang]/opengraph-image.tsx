import { ImageResponse } from "next/og";
import { getI18n } from "@/i18n/server";

export const alt = "Chizkeyk.uz";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const { t } = await getI18n();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FBF5EC", color: "#3B2418", fontFamily: "serif", position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 520, height: 520, borderRadius: 9999, background: "#F2D49B" }} />
        <div style={{ position: "absolute", right: 120, bottom: -160, width: 380, height: 380, borderRadius: 9999, background: "#A84F57" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 80px", width: 820 }}>
          <div style={{ fontSize: 40, fontWeight: 700, display: "flex" }}>
            Chizkeyk<span style={{ color: "#A84F57" }}>.uz</span>
          </div>
          <div style={{ fontSize: 72, lineHeight: 1.05, marginTop: 28, fontWeight: 700 }}>
            {`${t.hero.titleStart} ${t.hero.titleAccent} ${t.hero.titleEnd}`}
          </div>
          <div style={{ fontSize: 30, marginTop: 28, color: "#6B4A3A", fontFamily: "sans-serif" }}>{`${t.hero.sub} • 09:00–23:00`}</div>
        </div>
      </div>
    ),
    size,
  );
}
