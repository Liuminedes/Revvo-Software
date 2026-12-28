import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Tarjeta que aparece al compartir el link en WhatsApp, Facebook o LinkedIn.
export const alt = "Revvo: catálogo web y CRM para concesionarios";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const png = await readFile(join(process.cwd(), "public/marca/logo-clear.png"));
  const logo = `data:image/png;base64,${png.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 90px", background: "radial-gradient(circle at 80% 30%, rgba(249,115,22,0.35), transparent 55%), #07070C", color: "#F5F5F7", fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- next/og solo acepta <img> */}
        <img src={logo} width={520} height={156} alt="" style={{ marginLeft: -64 }} />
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
