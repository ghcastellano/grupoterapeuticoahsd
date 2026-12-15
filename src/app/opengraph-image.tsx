import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { schedule } from "@/lib/site";

export const alt = "Grupo Terapêutico para Adultos com Altas Habilidades/Superdotação, com Letícia Modafari";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const playfair = await readFile(join(process.cwd(), "assets/playfair-600.ttf"));

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0b1830 0%, #1e3a5f 60%, #2f5a63 100%)",
          color: "#faf9f6",
          fontFamily: "Playfair Display, Georgia, serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: 999,
            background: "radial-gradient(circle, rgba(127,168,140,0.55) 0%, rgba(127,168,140,0) 70%)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 24, letterSpacing: 6, textTransform: "uppercase", color: "#a8c5b8" }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#7fa88c" }} />
          Grupo terapêutico on-line
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 600, maxWidth: 980 }}>
            Para mentes que nunca desligam.
          </div>
          <div style={{ fontSize: 30, lineHeight: 1.35, color: "#d9e2ea", maxWidth: 900, fontFamily: "sans-serif" }}>
            Fortalecimento emocional para adultos com altas habilidades/superdotação, com a neuropsicóloga Letícia Modafari.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontFamily: "sans-serif" }}>
          <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#faf9f6" }}>
            <span style={{ padding: "12px 22px", borderRadius: 999, border: "1.5px solid rgba(250,249,246,0.35)" }}>
              {schedule.day}, {schedule.start} às {schedule.end}
            </span>
            <span style={{ padding: "12px 22px", borderRadius: 999, border: "1.5px solid rgba(250,249,246,0.35)" }}>
              {schedule.perMonth} encontros por mês
            </span>
          </div>
          <div style={{ fontSize: 26, color: "#a8c5b8" }}>Vagas abertas</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Playfair Display", data: playfair, weight: 600, style: "normal" }] }
  );
}
