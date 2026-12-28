import { ImageResponse } from "next/og";

// Tarjeta que aparece al compartir el link en WhatsApp, Facebook o LinkedIn.
export const alt = "Revvo: catálogo web y CRM para concesionarios";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 90px", background: "radial-gradient(circle at 80% 30%, rgba(249,115,22,0.35), transparent 55%), #07070C", color: "#F5F5F7", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg viewBox="0 0 120 120" width="72" height="72">
            <path d="M33.1 86.9 A38 38 0 1 1 86.9 86.9" fill="none" stroke="#F97316" strokeWidth="9" strokeLinecap="round" />
            <line x1="60" y1="60" x2="79" y2="41" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" />
            <circle cx="60" cy="60" r="10" fill="#FDBA74" />
            <circle cx="86.9" cy="86.9" r="9" fill="#00D4FF" stroke="#07070C" strokeWidth="4" />
          </svg>
          <span style={{ fontSize: 52, fontWeight: 700, letterSpacing: -1 }}>revvo</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: 26, fontSize: 58, fontWeight: 800, lineHeight: 1.06 }}>
          <span>Tus vehículos en vitrina</span>
          <span style={{ color: "#FDBA74" }}>y cada interesado en un solo lugar</span>
        </div>
        <div style={{ display: "flex", marginTop: 36, fontSize: 30, color: "rgba(245,245,247,0.7)" }}>Catálogo web · Inventario · CRM de interesados</div>
        <div style={{ display: "flex", marginTop: 44, fontSize: 24, color: "rgba(245,245,247,0.5)" }}>by Vyntra Orbit · revvo.vyntraorbit.com</div>
      </div>
    ),
    size,
  );
}
