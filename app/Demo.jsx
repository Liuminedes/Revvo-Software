"use client";
// Demo interactiva con datos de prueba. Sigue la estructura del panel real de Revvo (repo Drive-Sync):
// mismos módulos, estados de vehículo y de lead, y la regla que mueve el vehículo cuando cambia el lead.
import { useState } from "react";
import { Bike, Building2, CarFront, Check, Eye, LayoutDashboard, MessageCircle, Package, Phone, Store, Users } from "lucide-react";
import { DEMO } from "./content";

const SEED = [
  { id: 1, titulo: "Mazda CX-30 Touring", marca: "Mazda", anio: 2022, km: 28500, precio: 98900000, cat: "Carro", trans: "Automática", estado: "DISPONIBLE", destacado: true, sede: "Sede Norte", tono: "#64748b" },
  { id: 2, titulo: "Renault Duster Intens", marca: "Renault", anio: 2021, km: 41200, precio: 72500000, cat: "Carro", trans: "Manual", estado: "EN_NEGOCIACION", sede: "Sede Norte", tono: "#b45309" },
  { id: 3, titulo: "Kia Picanto Vibrant", marca: "Kia", anio: 2023, km: 12800, precio: 56900000, cat: "Carro", trans: "Automática", estado: "RESERVADO", sede: "Sede Sur", tono: "#be123c" },
  { id: 4, titulo: "Yamaha NMAX 155", marca: "Yamaha", anio: 2024, km: 3100, precio: 14900000, cat: "Moto", trans: "Automática", estado: "DISPONIBLE", sede: "Sede Sur", tono: "#1d4ed8" },
  { id: 5, titulo: "Chevrolet Onix LTZ", marca: "Chevrolet", anio: 2022, km: 35600, precio: 61500000, cat: "Carro", trans: "Automática", estado: "DISPONIBLE", sede: "Sede Norte", tono: "#0f766e" },
  { id: 6, titulo: "Bajaj Pulsar NS 200", marca: "Bajaj", anio: 2023, km: 8900, precio: 11200000, cat: "Moto", trans: "Manual", estado: "DISPONIBLE", sede: "Sede Sur", tono: "#7c3aed" },
];
const LEADS = [
  { id: 101, nombre: "Laura Castaño", tel: "300 000 0001", carId: 2, estado: "CONTACTADO", msg: "¿Reciben mi carro como parte de pago?", asesor: "Andrés Gómez" },
  { id: 102, nombre: "Julián Torres", tel: "300 000 0002", carId: 3, estado: "EN_SEGUIMIENTO", msg: "Quiero verlo el sábado", asesor: "Paula Ríos" },
];
const ENTREGAS = [
  { id: 1, titulo: "Entrega Chevrolet Tracker", cliente: "Familia Ramírez", visible: true, tono: "#0f766e" },
  { id: 2, titulo: "Entrega Kia Sportage", cliente: "Carolina M.", visible: true, tono: "#be123c" },
  { id: 3, titulo: "Entrega Yamaha XTZ 150", cliente: "Diego A.", visible: false, tono: "#1d4ed8" },
];
const NAMES = ["Camila Rojas", "Andrés Peña", "Valentina Ruiz", "Daniela Mejía", "Santiago López"];
const MSGS = ["¿Todavía está disponible?", "¿Tienen financiación?", "¿Puedo hacer una prueba de manejo?"];

// Estados reales del panel y sus colores
const VEH = {
  DISPONIBLE: { label: "Disponible", cls: "bg-[#dcfce7] text-[#166534]" },
  EN_NEGOCIACION: { label: "En negociación", cls: "bg-[#fef9c3] text-[#854d0e]" },
  RESERVADO: { label: "Reservado", cls: "bg-[#dbeafe] text-[#1e40af]" },
  VENDIDO: { label: "Vendido", cls: "bg-[#f3f4f6] text-[#374151]" },
};
const LEAD = {
  NUEVO: { label: "Nuevo", cls: "bg-[#dbeafe] text-[#1e40af]" },
  CONTACTADO: { label: "Contactado", cls: "bg-[#fef9c3] text-[#854d0e]" },
  EN_SEGUIMIENTO: { label: "En seguimiento", cls: "bg-[#f3e8ff] text-[#6b21a8]" },
  CONVERTIDO: { label: "Convertido", cls: "bg-[#dcfce7] text-[#166534]" },
  DESCARTADO: { label: "Descartado", cls: "bg-[#f3f4f6] text-[#374151]" },
};
// Igual que en el panel: al cambiar el lead, el vehículo cambia solo
const LEAD_TO_VEHICULO = { NUEVO: null, CONTACTADO: "EN_NEGOCIACION", EN_SEGUIMIENTO: "RESERVADO", CONVERTIDO: "VENDIDO", DESCARTADO: "DISPONIBLE" };
const USD_TO_COP = 4150;

const VIEWS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "inventario", label: "Inventario", icon: CarFront },
  { id: "leads", label: "Leads (CRM)", icon: Users },
  { id: "catalogo", label: "Catálogo público", icon: Store },
  { id: "entregas", label: "Reseñas y entregas", icon: Package },
  { id: "equipo", label: "Sedes y equipo", icon: Building2 },
];

const cop = (n) => `$${Math.round(n).toLocaleString("es-CO")}`;
const Badge = ({ map, k }) => <span className={`inline-flex whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium ${map[k].cls}`}>{map[k].label}</span>;
const Thumb = ({ car, size = 40 }) => {
  const Icon = car.cat === "Moto" ? Bike : CarFront;
  return (
    <span className="grid shrink-0 place-items-center rounded-md" style={{ width: size, height: size, background: `linear-gradient(135deg, ${car.tono}, ${car.tono}99)` }}>
      <Icon size={size * 0.5} className="text-white/90" aria-hidden="true" />
    </span>
  );
};
const Card = ({ children, className = "" }) => <div className={`rounded-xl border border-[var(--app-line)] bg-[var(--app-paper)] ${className}`}>{children}</div>;
const Title = ({ t, s }) => (
  <div className="mb-4">
    <h3 className="text-[19px] font-bold tracking-tight">{t}</h3>
    {s && <p className="mt-0.5 text-[13px] text-[var(--app-greige)]">{s}</p>}
  </div>
);

export default function Demo() {
  const [view, setView] = useState("dashboard");
  const [cars, setCars] = useState(SEED);
  const [leads, setLeads] = useState(LEADS);
  const [entregas, setEntregas] = useState(ENTREGAS);
  const [filtro, setFiltro] = useState("TODOS");
  const [cat, setCat] = useState("");
  const [moneda, setMoneda] = useState("COP");
  const [toast, setToast] = useState("");

  const say = (m) => { setToast(m); setTimeout(() => setToast(""), 2400); };
  const car = (id) => cars.find((c) => c.id === id);
  const setVeh = (id, estado) => setCars((cs) => cs.map((c) => (c.id === id ? { ...c, estado } : c)));

  const setLead = (lead, estado) => {
    setLeads((ls) => ls.map((l) => (l.id === lead.id ? { ...l, estado } : l)));
    const v = LEAD_TO_VEHICULO[estado];
    if (v) { setVeh(lead.carId, v); say(`Lead en «${LEAD[estado].label}» · vehículo pasó a «${VEH[v].label}»`); }
    else say(`Lead en «${LEAD[estado].label}»`);
  };
  const interesa = (c) => {
    const i = leads.length;
    setLeads((ls) => [{ id: Date.now(), nombre: NAMES[i % NAMES.length], tel: `300 000 00${10 + i}`, carId: c.id, estado: "NUEVO", msg: MSGS[i % MSGS.length], asesor: "" }, ...ls]);
    say("Nuevo lead desde el catálogo: ya está en Leads (CRM)");
  };
  const precio = (n) => (moneda === "COP" ? `${cop(n)} COP` : `US$${Math.round(n / USD_TO_COP).toLocaleString("es-CO")}`);

  const disp = cars.filter((c) => c.estado === "DISPONIBLE");
  const n = (e) => leads.filter((l) => l.estado === e).length;
  const enCatalogo = cars.filter((c) => c.estado !== "VENDIDO" && (!cat || c.cat === cat));
  const leadsVista = filtro === "TODOS" ? leads : leads.filter((l) => l.estado === filtro);

  return (
    <div className="relative overflow-hidden rounded-[20px] md:rounded-[24px] border border-line bg-frame shadow-[var(--shadow)]">
      {/* Marco de ventana, igual al de la demo de Orbix */}
      <div className="flex h-9 items-center gap-1.5 px-4">
        <span className="size-2.5 rounded-full bg-fg/15" /><span className="size-2.5 rounded-full bg-fg/15" /><span className="size-2.5 rounded-full bg-fg/15" />
        <span className="ml-auto rounded-full bg-[#F59E0B]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#B45309] dark:text-[#FBBF24]">{DEMO.badge}</span>
      </div>
      <div className="flex h-[640px] flex-col bg-[var(--app-bg)] text-[var(--app-ink)] md:h-[620px] md:flex-row">
        {/* Menú lateral (arriba en celular), con los módulos del panel real */}
        <aside className="shrink-0 border-b border-[var(--app-line)] bg-[var(--app-paper)] md:w-[210px] md:border-b-0 md:border-r">
          <div className="hidden h-14 items-center gap-2 border-b border-[var(--app-line)] px-4 md:flex">
            <span className="font-[family-name:var(--font-michroma)] text-[13px] tracking-[0.08em]">
              RE<span className="text-[#FDBA74]">V</span><span className="ml-[-0.42em] text-[#F97316]">V</span>O<span className="text-[#00D4FF]">.</span>
            </span>
          </div>
          <nav aria-label="Módulos de Revvo" className="flex gap-1 overflow-x-auto p-2 md:flex-col md:p-3">
            {VIEWS.map((v) => {
              const Icon = v.icon;
              const on = view === v.id;
              return (
                <button key={v.id} type="button" onClick={() => setView(v.id)} aria-pressed={on}
                  className={`flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${on ? "bg-[#F97316]/12 text-[#EA580C]" : "text-[var(--app-greige)] hover:bg-[var(--app-muted)]"}`}>
                  <Icon size={15} aria-hidden="true" /> {v.label}
                  {v.id === "leads" && n("NUEVO") > 0 && <span className="rounded-full bg-[#F97316] px-1.5 text-[10px] text-white">{n("NUEVO")}</span>}
                </button>
              );
            })}
          </nav>
          <div className="hidden items-center gap-2.5 border-t border-[var(--app-line)] p-4 md:flex">
            <span className="grid size-8 place-items-center rounded-full bg-[#F97316]/15 text-[11px] font-bold text-[#EA580C]">VO</span>
            <span className="text-[12px] leading-tight">Valentina Ortiz<span className="block text-[var(--app-greige)]">Administradora</span></span>
          </div>
        </aside>

        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto p-4 md:p-6">

          {view === "dashboard" && (
            <>
              <Title t="Dashboard general" s="Bienvenida, Valentina. Resumen en tiempo real de tu concesionario." />
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { t: "Vehículos disponibles", v: `${disp.length} / ${cars.length}`, d: "Unidades activas para la venta en el catálogo." },
                  { t: "Valor del inventario", v: cop(disp.reduce((s, c) => s + c.precio, 0)), d: "Suma de los vehículos disponibles." },
                  { t: "Leads nuevos por gestionar", v: n("NUEVO"), d: `${n("EN_SEGUIMIENTO")} en seguimiento · ${n("CONVERTIDO")} ventas cerradas` },
                ].map((k) => (
                  <Card key={k.t} className="p-4">
                    <p className="text-[12px] font-medium text-[var(--app-greige)]">{k.t}</p>
                    <p className="mt-2 text-[24px] font-bold tracking-tight">{k.v}</p>
                    <p className="mt-1.5 text-[11px] text-[var(--app-greige)]">{k.d}</p>
                  </Card>
                ))}
              </div>
              <Card className="mt-4 p-4">
                <p className="mb-3 text-[13px] font-semibold">Últimos leads</p>
                <ul className="flex flex-col gap-2.5">
                  {leads.slice(0, 3).map((l) => (
                    <li key={l.id} className="flex items-center gap-3 text-[13px]">
                      <Thumb car={car(l.carId)} size={32} />
                      <span className="min-w-0 flex-1 truncate"><b className="font-medium">{l.nombre}</b> · {car(l.carId).titulo}</span>
                      <Badge map={LEAD} k={l.estado} />
                    </li>
                  ))}
                </ul>
              </Card>
              <p className="mt-4 text-[13px] text-[var(--app-greige)]">Prueba: ve al <button type="button" onClick={() => setView("catalogo")} className="font-medium text-[#EA580C] underline">catálogo público</button> y toca «Me interesa».</p>
            </>
          )}

          {view === "inventario" && (
            <>
              <Title t="Inventario" s="Cambia el estado y el catálogo público se actualiza al instante." />
              <Card className="overflow-hidden">
                <table className="w-full text-left text-[13px]">
                  <thead className="bg-[var(--app-muted)] text-[11px] text-[var(--app-greige)]">
                    <tr><th className="py-2.5 pl-3 font-medium">Producto</th><th className="hidden py-2.5 font-medium sm:table-cell">Categoría</th><th className="hidden py-2.5 font-medium sm:table-cell">Precio</th><th className="py-2.5 pr-3 font-medium">Estado</th></tr>
                  </thead>
                  <tbody>
                    {cars.map((c) => (
                      <tr key={c.id} className="border-t border-[var(--app-line)]">
                        <td className="py-2.5 pl-3">
                          <span className="flex items-center gap-2.5">
                            <Thumb car={c} />
                            <span className="min-w-0"><span className="block truncate font-medium">{c.titulo}</span><span className="block text-[11px] text-[var(--app-greige)]">{c.marca} · {c.anio}<span className="sm:hidden"> · {cop(c.precio)}</span></span></span>
                          </span>
                        </td>
                        <td className="hidden py-2.5 text-[var(--app-gink)] sm:table-cell">{c.cat}</td>
                        <td className="hidden py-2.5 font-semibold sm:table-cell">{cop(c.precio)}</td>
                        <td className="py-2.5 pr-3">
                          <select value={c.estado} aria-label={`Estado de ${c.titulo}`}
                            onChange={(e) => { setVeh(c.id, e.target.value); say(e.target.value === "VENDIDO" ? "Vendido: ya no aparece en el catálogo" : `Estado: ${VEH[e.target.value].label}`); }}
                            className={`rounded-full border-0 px-2 py-1 text-[11px] font-medium ${VEH[c.estado].cls}`}>
                            {Object.entries(VEH).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            </>
          )}

          {view === "leads" && (
            <>
              <Title t="Leads (CRM)" s="Al avanzar un lead, el vehículo cambia solo: contactado → en negociación, en seguimiento → reservado, convertido → vendido." />
              <div className="mb-3 flex flex-wrap gap-2">
                {["NUEVO", "CONTACTADO", "EN_SEGUIMIENTO", "CONVERTIDO", "TODOS"].map((k) => (
                  <button key={k} type="button" onClick={() => setFiltro(k)} aria-pressed={filtro === k}
                    className={`rounded-lg border px-3 py-1.5 text-left text-[12px] ${filtro === k ? "border-[#F97316] bg-[#F97316]/10" : "border-[var(--app-line)] bg-[var(--app-paper)]"}`}>
                    <span className="block text-[var(--app-greige)]">{k === "TODOS" ? "Todos" : LEAD[k].label}</span>
                    <b className="text-[16px]">{k === "TODOS" ? leads.length : n(k)}</b>
                  </button>
                ))}
              </div>
              <ul className="flex flex-col gap-2">
                {leadsVista.map((l) => {
                  const c = car(l.carId);
                  return (
                    <li key={l.id}>
                      <Card className="flex flex-wrap items-center gap-3 p-3">
                        <div className="min-w-[150px] flex-1">
                          <p className="text-[14px] font-semibold">{l.nombre}</p>
                          <p className="truncate text-[12px] text-[var(--app-greige)]">“{l.msg}”</p>
                          <p className="mt-0.5 flex items-center gap-1 text-[11px] text-[var(--app-greige)]"><Phone size={11} /> {l.tel}{l.asesor && ` · Atiende: ${l.asesor}`}</p>
                        </div>
                        <div className="flex min-w-[150px] items-center gap-2">
                          <Thumb car={c} size={32} />
                          <span className="text-[12px] leading-tight">{c.titulo}<span className="mt-0.5 block"><Badge map={VEH} k={c.estado} /></span></span>
                        </div>
                        <select value={l.estado} onChange={(e) => setLead(l, e.target.value)} aria-label={`Estado del lead de ${l.nombre}`}
                          className={`rounded-full border-0 px-2 py-1 text-[11px] font-medium ${LEAD[l.estado].cls}`}>
                          {Object.entries(LEAD).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                        </select>
                        <button type="button" onClick={() => say("En Revvo esto abre el chat de WhatsApp del cliente")} aria-label={`Escribir a ${l.nombre} por WhatsApp`}
                          className="grid size-9 place-items-center rounded-full bg-[#25D366] text-white"><MessageCircle size={16} /></button>
                      </Card>
                    </li>
                  );
                })}
                {!leadsVista.length && <p className="py-10 text-center text-[13px] text-[var(--app-greige)]">No hay leads con ese estado.</p>}
              </ul>
            </>
          )}

          {view === "catalogo" && (
            <>
              <Title t="Catálogo público" s="Lo que ve tu cliente cuando le compartes el link." />
              <Card className="mb-3 flex flex-wrap items-center gap-3 p-3">
                <span className="grid size-10 place-items-center rounded-full bg-[#F97316]/15 text-[12px] font-bold text-[#EA580C]">AG</span>
                <span className="min-w-0 flex-1 text-[13px] leading-tight"><b>Andrés Gómez</b><span className="block text-[12px] text-[var(--app-greige)]">Asesor comercial · «Te ayudo a encontrar tu próximo carro»</span></span>
                <button type="button" onClick={() => say("Abre WhatsApp con el asesor")} className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#25D366] px-3 text-[12px] font-medium text-white"><MessageCircle size={14} /> WhatsApp</button>
              </Card>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                {[["", "Todos"], ["Carro", "Carros"], ["Moto", "Motos"]].map(([k, t]) => (
                  <button key={t} type="button" onClick={() => setCat(k)} aria-pressed={cat === k}
                    className={`rounded-full border px-3 py-1 text-[12px] ${cat === k ? "border-[#F97316] text-[#EA580C]" : "border-[var(--app-line)] text-[var(--app-greige)]"}`}>{t}</button>
                ))}
                <span className="ml-auto flex overflow-hidden rounded-full border border-[var(--app-line)] text-[11px]">
                  {["COP", "USD"].map((m) => (
                    <button key={m} type="button" onClick={() => setMoneda(m)} aria-pressed={moneda === m} className={`px-2.5 py-1 ${moneda === m ? "bg-[var(--app-ink)] text-[var(--app-paper)]" : "text-[var(--app-greige)]"}`}>{m}</button>
                  ))}
                </span>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {enCatalogo.map((c) => {
                  const Icon = c.cat === "Moto" ? Bike : CarFront;
                  return (
                    <li key={c.id}>
                      <Card className="overflow-hidden">
                        <div className="relative grid aspect-[16/9] place-items-center" style={{ background: `linear-gradient(135deg, ${c.tono}, ${c.tono}99)` }}>
                          <Icon size={46} className="text-white/85" aria-hidden="true" />
                          {c.destacado && <span className="absolute right-2 top-2 rounded-md bg-[#F97316] px-2 py-0.5 text-[11px] font-medium text-white">Destacado</span>}
                          {c.estado !== "DISPONIBLE" && <span className="absolute left-2 top-2 rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white">{VEH[c.estado].label}</span>}
                        </div>
                        <div className="p-3">
                          <p className="text-[14px] font-semibold leading-tight">{c.titulo}</p>
                          <p className="mt-1 text-[11px] text-[var(--app-greige)]">{c.anio} · {c.km.toLocaleString("es-CO")} km · {c.trans}</p>
                          <p className="mt-2 text-[16px] font-bold tracking-tight">{precio(c.precio)}</p>
                          <div className="mt-3 flex gap-2">
                            <button type="button" onClick={() => say("Ficha completa del vehículo, con link propio para compartir")} aria-label={`Ver detalles de ${c.titulo}`}
                              className="grid size-9 shrink-0 place-items-center rounded-lg border border-[var(--app-line)] text-[var(--app-gink)]"><Eye size={15} /></button>
                            <button type="button" onClick={() => interesa(c)} className="h-9 flex-1 rounded-lg bg-[var(--app-ink)] text-[13px] font-medium text-[var(--app-paper)]">Me interesa</button>
                          </div>
                        </div>
                      </Card>
                    </li>
                  );
                })}
              </ul>
            </>
          )}

          {view === "entregas" && (
            <>
              <Title t="Reseñas y entregas" s="Fotos de clientes recibiendo su vehículo. Tú decides cuáles se ven en el catálogo." />
              <ul className="grid gap-3 sm:grid-cols-3">
                {entregas.map((e) => (
                  <li key={e.id}>
                    <Card className="overflow-hidden">
                      <div className="grid aspect-[4/3] place-items-center" style={{ background: `linear-gradient(135deg, ${e.tono}, ${e.tono}99)` }}><Package size={40} className="text-white/85" aria-hidden="true" /></div>
                      <div className="p-3">
                        <p className="text-[13px] font-semibold">{e.titulo}</p>
                        <p className="text-[12px] text-[var(--app-greige)]">{e.cliente}</p>
                        <button type="button" onClick={() => setEntregas((es) => es.map((x) => (x.id === e.id ? { ...x, visible: !x.visible } : x)))} aria-pressed={e.visible}
                          className={`mt-2 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${e.visible ? "bg-[#dcfce7] text-[#166534]" : "bg-[#f3f4f6] text-[#374151]"}`}>
                          {e.visible && <Check size={12} />} {e.visible ? "Visible en catálogo" : "Oculta"}
                        </button>
                      </div>
                    </Card>
                  </li>
                ))}
              </ul>
            </>
          )}

          {view === "equipo" && (
            <>
              <Title t="Sedes y equipo" s="Cada vehículo pertenece a una sede y cada persona entra con su rol." />
              <div className="grid gap-3 sm:grid-cols-2">
                {["Sede Norte", "Sede Sur"].map((s) => (
                  <Card key={s} className="p-4">
                    <p className="text-[14px] font-semibold">{s}</p>
                    <p className="mt-1 text-[12px] text-[var(--app-greige)]">{cars.filter((c) => c.sede === s && c.estado !== "VENDIDO").length} vehículos activos</p>
                  </Card>
                ))}
              </div>
              <Card className="mt-3 divide-y divide-[var(--app-line)]">
                {[["Valentina Ortiz", "Administradora"], ["Andrés Gómez", "Asesor · Sede Norte"], ["Paula Ríos", "Asesora · Sede Sur"]].map(([nm, r]) => (
                  <div key={nm} className="flex items-center justify-between p-3 text-[13px]"><span className="font-medium">{nm}</span><span className="text-[12px] text-[var(--app-greige)]">{r}</span></div>
                ))}
              </Card>
              <p className="mt-3 text-[12px] text-[var(--app-greige)]">Y cuando quieras, descargas una copia de seguridad con todo, fotos incluidas.</p>
            </>
          )}
        </div>
      </div>

      {toast && (
        <div role="status" className="pointer-events-none absolute left-1/2 top-12 z-10 max-w-[92%] -translate-x-1/2 rounded-full bg-[var(--app-ink)] px-4 py-2 text-center text-[13px] text-[var(--app-paper)] shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
