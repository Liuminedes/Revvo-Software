"use client";
// Demo interactiva con datos de prueba. Sigue el panel real de Revvo (repo Drive-Sync):
// mismos módulos, estados de vehículo y de lead, la regla que mueve el vehículo cuando cambia el lead,
// catálogo con filtros, ficha, «Me interesa», tarjeta del asesor, reseñas, entregas, sedes y copia de seguridad.
import { useState } from "react";
import {
  Bike, Building2, CarFront, Check, Download, Eye, LayoutDashboard, Link2, MessageCircle, Package, Phone, Plus, Search, Share2, Star, Store, Users, X,
} from "lucide-react";
import { DEMO } from "./content";

/* ---------- datos de prueba ---------- */
const BUSINESS = "Autos del Valle";
const SEED = [
  { id: 1, titulo: "Mazda CX-30 Touring", marca: "Mazda", anio: 2022, km: 28500, precio: 98900000, cat: "Carro", trans: "Automática", comb: "Gasolina", color: "Gris", estado: "DISPONIBLE", destacado: true, sede: "Sede Norte", tono: "#64748b" },
  { id: 2, titulo: "Renault Duster Intens", marca: "Renault", anio: 2021, km: 41200, precio: 72500000, cat: "Carro", trans: "Manual", comb: "Gasolina", color: "Naranja", estado: "EN_NEGOCIACION", sede: "Sede Norte", tono: "#b45309" },
  { id: 3, titulo: "Kia Picanto Vibrant", marca: "Kia", anio: 2023, km: 12800, precio: 56900000, cat: "Carro", trans: "Automática", comb: "Gasolina", color: "Rojo", estado: "RESERVADO", sede: "Sede Sur", tono: "#be123c" },
  { id: 4, titulo: "Yamaha NMAX 155", marca: "Yamaha", anio: 2024, km: 3100, precio: 14900000, cat: "Moto", trans: "Automática", comb: "Gasolina", color: "Azul", estado: "DISPONIBLE", sede: "Sede Sur", tono: "#1d4ed8" },
  { id: 5, titulo: "Chevrolet Onix LTZ", marca: "Chevrolet", anio: 2022, km: 35600, precio: 61500000, cat: "Carro", trans: "Automática", comb: "Gasolina", color: "Verde", estado: "DISPONIBLE", destacado: true, sede: "Sede Norte", tono: "#0f766e" },
  { id: 6, titulo: "Bajaj Pulsar NS 200", marca: "Bajaj", anio: 2023, km: 8900, precio: 11200000, cat: "Moto", trans: "Manual", comb: "Gasolina", color: "Morado", estado: "DISPONIBLE", sede: "Sede Sur", tono: "#7c3aed" },
  { id: 7, titulo: "Renault Kwid Zen", marca: "Renault", anio: 2020, km: 52300, precio: 38900000, cat: "Carro", trans: "Manual", comb: "Gasolina", color: "Blanco", estado: "VENDIDO", sede: "Sede Sur", tono: "#94a3b8" },
];
const NEW_CAR = { id: 8, titulo: "Toyota Corolla Cross XLI", marca: "Toyota", anio: 2023, km: 19800, precio: 112000000, cat: "Carro", trans: "CVT", comb: "Híbrido", color: "Plata", estado: "DISPONIBLE", sede: "Sede Norte", tono: "#475569" };
const ASESORES = [
  { name: "Andrés Gómez", sede: "Sede Norte", color: "#EA580C" },
  { name: "Paula Ríos", sede: "Sede Sur", color: "#0E7490" },
];
const SEED_LEADS = [
  { id: 101, nombre: "Laura Castaño", tel: "300 000 0001", carId: 2, estado: "CONTACTADO", msg: "¿Reciben mi carro como parte de pago?", asesor: "Andrés Gómez", origen: "Catálogo público", t: "Ayer" },
  { id: 102, nombre: "Julián Torres", tel: "300 000 0002", carId: 3, estado: "EN_SEGUIMIENTO", msg: "Quiero verlo el sábado", asesor: "Paula Ríos", origen: "WhatsApp", t: "Ayer" },
  { id: 103, nombre: "Sofía Herrera", tel: "300 000 0003", carId: 7, estado: "CONVERTIDO", msg: "Listo, lo recojo el viernes", asesor: "Paula Ríos", origen: "Catálogo público", t: "Hace 3 días" },
];
const ENTREGAS = [
  { id: 1, titulo: "Entrega Chevrolet Tracker", cliente: "Familia Ramírez", visible: true, tono: "#0f766e" },
  { id: 2, titulo: "Entrega Kia Sportage", cliente: "Carolina M.", visible: true, tono: "#be123c" },
  { id: 3, titulo: "Entrega Yamaha XTZ 150", cliente: "Diego A.", visible: false, tono: "#1d4ed8" },
];
const RESENAS = [
  { id: 1, nombre: "Carolina M.", stars: 5, texto: "Me mandaron las fotos y el precio en minutos. Todo claro desde el inicio.", visible: true },
  { id: 2, nombre: "Diego A.", stars: 5, texto: "La moto estaba tal cual en el catálogo.", visible: true },
  { id: 3, nombre: "Felipe R.", stars: 4, texto: "Buena atención, el trámite tomó un par de días.", visible: false },
];
const NAMES = ["Camila Rojas", "Andrés Peña", "Valentina Ruiz", "Daniela Mejía", "Santiago López"];

/* ---------- reglas (iguales al panel real) ---------- */
const VEH = {
  DISPONIBLE: { label: "Disponible", cls: "bg-[#dcfce7] text-[#166534]", bar: "#22c55e" },
  EN_NEGOCIACION: { label: "En negociación", cls: "bg-[#fef9c3] text-[#854d0e]", bar: "#eab308" },
  RESERVADO: { label: "Reservado", cls: "bg-[#dbeafe] text-[#1e40af]", bar: "#3b82f6" },
  VENDIDO: { label: "Vendido", cls: "bg-[#f3f4f6] text-[#374151]", bar: "#9ca3af" },
  INACTIVO: { label: "Inactivo", cls: "bg-[#fee2e2] text-[#991b1b]", bar: "#ef4444" },
};
const LEAD = {
  NUEVO: { label: "Nuevo", cls: "bg-[#dbeafe] text-[#1e40af]" },
  CONTACTADO: { label: "Contactado", cls: "bg-[#fef9c3] text-[#854d0e]" },
  EN_SEGUIMIENTO: { label: "En seguimiento", cls: "bg-[#f3e8ff] text-[#6b21a8]" },
  CONVERTIDO: { label: "Convertido", cls: "bg-[#dcfce7] text-[#166534]" },
  DESCARTADO: { label: "Descartado", cls: "bg-[#f3f4f6] text-[#374151]" },
};
const LEAD_FLOW = ["NUEVO", "CONTACTADO", "EN_SEGUIMIENTO", "CONVERTIDO"];
// Igual que en el panel: al cambiar el lead, el vehículo cambia solo
const LEAD_TO_VEHICULO = { NUEVO: null, CONTACTADO: "EN_NEGOCIACION", EN_SEGUIMIENTO: "RESERVADO", CONVERTIDO: "VENDIDO", DESCARTADO: "DISPONIBLE" };
const USD_TO_COP = 4150;

const NAV = [
  { group: "Inicio", items: [{ id: "dashboard", label: "Dashboard", icon: LayoutDashboard }] },
  { group: "Operación", items: [{ id: "inventario", label: "Inventario", icon: CarFront }, { id: "leads", label: "Leads (CRM)", icon: Users }] },
  { group: "Vitrina", items: [{ id: "catalogo", label: "Catálogo público", icon: Store }, { id: "entregas", label: "Reseñas y entregas", icon: Package }] },
  { group: "Administración", items: [{ id: "equipo", label: "Sedes y usuarios", icon: Building2 }] },
];

const cop = (n) => `$${Math.round(n).toLocaleString("es-CO")}`;
const initials = (n) => n.split(" ").map((w) => w[0]).join("").slice(0, 2);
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
const Label = ({ children }) => <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--app-greige)]">{children}</p>;
const Title = ({ t, s, children }) => (
  <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
    <div>
      <h3 className="text-[19px] font-bold tracking-tight">{t}</h3>
      {s && <p className="mt-0.5 text-[13px] text-[var(--app-greige)]">{s}</p>}
    </div>
    {children}
  </div>
);
const Btn = ({ children, onClick, tone = "dark", disabled, label, type = "button" }) => (
  <button type={type} onClick={onClick} disabled={disabled} aria-label={label}
    className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 text-[12px] font-medium disabled:opacity-40 ${{ orange: "bg-[#EA580C] text-white hover:bg-[#C2410C]", ghost: "border border-[var(--app-line)] bg-[var(--app-paper)] text-[var(--app-gink)] hover:bg-[var(--app-muted)]", wa: "bg-[#25D366] text-white", dark: "bg-[var(--app-ink)] text-[var(--app-paper)]" }[tone]}`}>
    {children}
  </button>
);
const Select = ({ label, value, onChange, children, className = "" }) => (
  <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)} className={`h-8 rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] px-2 text-[12px] ${className}`}>{children}</select>
);
const Logo = () => (
  <span className="font-[family-name:var(--font-michroma)] text-[13px] tracking-[0.08em]">
    RE<span className="text-[#FDBA74]">V</span><span className="ml-[-0.42em] text-[#F97316]">V</span>O<span className="text-[#00D4FF]">.</span>
  </span>
);

export default function Demo() {
  const [view, setView] = useState("dashboard");
  const [cars, setCars] = useState(SEED);
  const [leads, setLeads] = useState(SEED_LEADS);
  const [entregas, setEntregas] = useState(ENTREGAS);
  const [resenas, setResenas] = useState(RESENAS);
  const [toast, setToast] = useState("");
  const [ficha, setFicha] = useState(null); // { id, from: "inventario" | "catalogo" }
  const [form, setForm] = useState({ nombre: "", tel: "" });
  // inventario
  const [invEstado, setInvEstado] = useState("TODOS");
  const [q, setQ] = useState("");
  // leads
  const [filtro, setFiltro] = useState("TODOS");
  const [openLead, setOpenLead] = useState(101);
  // catálogo
  const [marca, setMarca] = useState("");
  const [cat, setCat] = useState("");
  const [trans, setTrans] = useState("");
  const [orden, setOrden] = useState("");
  const [moneda, setMoneda] = useState("COP");

  const say = (m) => { setToast(m); setTimeout(() => setToast(""), 2600); };
  const car = (id) => cars.find((c) => c.id === id);
  const setVeh = (id, patch) => setCars((cs) => cs.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  const patchLead = (id, patch) => setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, ...patch } : l)));
  const setLeadEstado = (lead, estado) => {
    patchLead(lead.id, { estado });
    const v = LEAD_TO_VEHICULO[estado];
    if (v) { setVeh(lead.carId, { estado: v }); say(`Lead en «${LEAD[estado].label}» · el vehículo pasó a «${VEH[v].label}»`); }
    else say(`Lead en «${LEAD[estado].label}»`);
  };
  const interesa = (c, nombre, tel) => {
    const i = leads.length;
    const id = Math.max(...leads.map((l) => l.id)) + 1;
    setLeads((ls) => [{ id, nombre: nombre || NAMES[i % NAMES.length], tel: tel || `300 000 00${10 + i}`, carId: c.id, estado: "NUEVO", msg: "¿Todavía está disponible?", asesor: "", origen: "Catálogo público", t: "Ahora" }, ...ls]);
    setOpenLead(id);
    say("Solicitud enviada: el lead ya está en Leads (CRM)");
  };
  const precio = (n) => (moneda === "COP" ? `${cop(n)} COP` : `US$${Math.round(n / USD_TO_COP).toLocaleString("es-CO")}`);
  const share = (c) => say(`Link copiado: tuconcesionario.com/catalogo?v=${c.id}`);

  const disp = cars.filter((c) => c.estado === "DISPONIBLE");
  const n = (e) => leads.filter((l) => l.estado === e).length;
  const nv = (e) => cars.filter((c) => c.estado === e).length;
  const shownInv = cars.filter((c) => (invEstado === "TODOS" || c.estado === invEstado) && (!q || `${c.titulo} ${c.marca}`.toLowerCase().includes(q.toLowerCase())));
  const enCatalogo = cars
    .filter((c) => !["VENDIDO", "INACTIVO"].includes(c.estado) && (!cat || c.cat === cat) && (!marca || c.marca === marca) && (!trans || c.trans === trans))
    .sort((a, b) => (orden === "asc" ? a.precio - b.precio : orden === "desc" ? b.precio - a.precio : (b.destacado ? 1 : 0) - (a.destacado ? 1 : 0)));
  const chips = [marca && ["Marca", marca, () => setMarca("")], cat && ["Tipo", cat, () => setCat("")], trans && ["Transmisión", trans, () => setTrans("")]].filter(Boolean);
  const leadsVista = filtro === "TODOS" ? leads : leads.filter((l) => l.estado === filtro);
  const lead = leads.find((l) => l.id === openLead);
  const marcas = [...new Set(cars.filter((c) => !["VENDIDO", "INACTIVO"].includes(c.estado)).map((c) => c.marca))].sort();

  return (
    <div className="relative overflow-hidden rounded-[20px] md:rounded-[24px] border border-line bg-frame shadow-[var(--shadow)]">
      {/* Marco de ventana, igual al de las demos de Orbix y SyncDealer */}
      <div className="flex h-9 items-center gap-1.5 px-4">
        <span className="size-2.5 rounded-full bg-fg/15" /><span className="size-2.5 rounded-full bg-fg/15" /><span className="size-2.5 rounded-full bg-fg/15" />
        <span className="ml-auto rounded-full bg-[#F59E0B]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#B45309] dark:text-[#FBBF24]">{DEMO.badge}</span>
      </div>
      <div className="flex h-[700px] flex-col bg-[var(--app-bg)] text-[var(--app-ink)] md:h-[680px] md:flex-row">
        <aside className="flex shrink-0 flex-col border-b border-[var(--app-line)] bg-[var(--app-paper)] md:w-[212px] md:border-b-0 md:border-r">
          <div className="hidden h-14 items-center border-b border-[var(--app-line)] px-4 md:flex"><Logo /></div>
          <nav aria-label="Módulos de Revvo" className="flex gap-1 overflow-x-auto p-2 md:flex-col md:gap-0 md:overflow-y-auto md:p-3">
            {NAV.map((g) => (
              <div key={g.group} className="flex gap-1 md:mb-2 md:block">
                <p className="hidden px-3 pb-1 pt-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--app-greige)] md:block">{g.group}</p>
                {g.items.map((v) => {
                  const Icon = v.icon;
                  const on = view === v.id;
                  return (
                    <button key={v.id} type="button" onClick={() => setView(v.id)} aria-pressed={on}
                      className={`flex w-full shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${on ? "bg-[#F97316]/12 text-[#EA580C]" : "text-[var(--app-greige)] hover:bg-[var(--app-muted)]"}`}>
                      <Icon size={15} aria-hidden="true" /> {v.label}
                      {v.id === "leads" && n("NUEVO") > 0 && <span className="ml-auto rounded-full bg-[#F97316] px-1.5 text-[10px] leading-4 text-white">{n("NUEVO")}</span>}
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>
          <div className="mt-auto hidden items-center gap-2.5 border-t border-[var(--app-line)] p-4 md:flex">
            <span className="grid size-8 place-items-center rounded-full bg-[#F97316]/15 text-[11px] font-bold text-[#EA580C]">VO</span>
            <span className="text-[12px] leading-tight">Valentina Ortiz<span className="block text-[var(--app-greige)]">Administradora</span></span>
          </div>
        </aside>

        <div className="relative flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="flex items-center gap-3 border-b border-[var(--app-line)] bg-[var(--app-paper)] px-4 py-2.5">
            <span className="grid size-7 shrink-0 place-items-center rounded-[8px] bg-[#EA580C] text-[12px] font-bold text-white" aria-hidden="true">A</span>
            <span className="min-w-0"><b className="block truncate text-[13px] font-semibold">{BUSINESS}</b><span className="hidden text-[11px] text-[var(--app-greige)] sm:block">2 sedes · 2 asesores</span></span>
            <span className="ml-auto hidden items-center gap-1.5 rounded-full bg-[#15803D]/10 px-2.5 py-1 text-[11.5px] font-semibold text-[#15803D] sm:flex"><span className="size-1.5 rounded-full bg-[#22c55e]" />Catálogo en línea</span>
            <Btn tone="ghost" onClick={() => say("Link del catálogo copiado: tuconcesionario.com/catalogo")} label="Copiar link del catálogo"><Link2 size={14} /><span className="hidden sm:inline">Copiar link</span></Btn>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-4 md:p-6">
            {view === "dashboard" && (
              <>
                <Title t="Dashboard general" s="Bienvenida, Valentina. Resumen en tiempo real de tu concesionario." />
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    ["Vehículos disponibles", `${disp.length} / ${cars.length}`, "Unidades activas para la venta en el catálogo."],
                    ["Valor del inventario", cop(disp.reduce((s, c) => s + c.precio, 0)), "Suma de los vehículos disponibles."],
                    ["Leads nuevos por gestionar", n("NUEVO"), `${n("EN_SEGUIMIENTO")} en seguimiento · ${n("CONVERTIDO")} ventas cerradas`],
                  ].map(([t, v, d]) => (
                    <Card key={t} className="p-4"><p className="text-[12px] font-medium text-[var(--app-greige)]">{t}</p><p className="mt-2 text-[22px] font-bold tracking-tight">{v}</p><p className="mt-1.5 text-[11px] text-[var(--app-greige)]">{d}</p></Card>
                  ))}
                </div>
                <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
                  <Card className="p-4">
                    <Label>Inventario por estado</Label>
                    <div className="flex h-3 overflow-hidden rounded-full bg-[var(--app-muted)]" role="img" aria-label={Object.keys(VEH).map((k) => `${VEH[k].label} ${nv(k)}`).join(", ")}>
                      {Object.keys(VEH).map((k) => <span key={k} style={{ width: `${(nv(k) / cars.length) * 100}%`, background: VEH[k].bar }} />)}
                    </div>
                    <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[12px]">
                      {Object.keys(VEH).map((k) => <li key={k} className="flex items-center justify-between gap-2"><span className="flex items-center gap-1.5"><i className="size-2 rounded-full" style={{ background: VEH[k].bar }} />{VEH[k].label}</span><b>{nv(k)}</b></li>)}
                    </ul>
                  </Card>
                  <Card className="p-4">
                    <Label>Embudo de leads</Label>
                    <div className="grid grid-cols-4 gap-2">
                      {LEAD_FLOW.map((k) => (
                        <button key={k} type="button" onClick={() => { setFiltro(k); setView("leads"); }} className="rounded-lg bg-[var(--app-muted)] p-2.5 text-left hover:ring-1 hover:ring-[#F97316]/40">
                          <p className="text-[20px] font-bold leading-none">{n(k)}</p><p className="mt-1.5 truncate text-[11px] text-[var(--app-greige)]">{LEAD[k].label}</p>
                        </button>
                      ))}
                    </div>
                  </Card>
                </div>
                <Card className="mt-4 p-4">
                  <Label>Últimos leads</Label>
                  <ul className="flex flex-col gap-2.5">
                    {leads.slice(0, 3).map((l) => (
                      <li key={l.id}>
                        <button type="button" onClick={() => { setOpenLead(l.id); setFiltro("TODOS"); setView("leads"); }} className="flex w-full items-center gap-3 text-left text-[13px]">
                          <Thumb car={car(l.carId)} size={32} />
                          <span className="min-w-0 flex-1 truncate"><b className="font-medium">{l.nombre}</b> · {car(l.carId).titulo}</span>
                          <span className="hidden text-[11px] text-[var(--app-greige)] sm:inline">{l.t}</span>
                          <Badge map={LEAD} k={l.estado} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </Card>
                <p className="mt-4 text-[13px] text-[var(--app-greige)]">Prueba: abre el <button type="button" onClick={() => setView("catalogo")} className="font-medium text-[#EA580C] underline">catálogo público</button>, entra a un carro y envía tu solicitud.</p>
              </>
            )}

            {view === "inventario" && (
              <>
                <Title t="Inventario" s="Cambia el estado y el catálogo público se actualiza al instante.">
                  <Btn tone="orange" disabled={!!car(8)} onClick={() => { setCars((cs) => [NEW_CAR, ...cs]); say("Vehículo publicado: ya aparece en el catálogo"); }}><Plus size={14} /> {car(8) ? "Vehículo agregado" : "Nuevo vehículo"}</Btn>
                </Title>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  {["TODOS", ...Object.keys(VEH)].map((k) => (
                    <button key={k} type="button" onClick={() => setInvEstado(k)} aria-pressed={invEstado === k}
                      className={`rounded-full border px-3 py-1 text-[12px] ${invEstado === k ? "border-[#F97316] bg-[#F97316]/10 text-[#EA580C]" : "border-[var(--app-line)] text-[var(--app-greige)]"}`}>
                      {k === "TODOS" ? "Todos" : VEH[k].label} <b className="ml-0.5">{k === "TODOS" ? cars.length : nv(k)}</b>
                    </button>
                  ))}
                  <label className="ml-auto flex h-8 items-center gap-1.5 rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] px-2 text-[12px]">
                    <Search size={13} className="text-[var(--app-greige)]" aria-hidden="true" />
                    <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar marca o modelo" aria-label="Buscar en el inventario" className="w-[140px] bg-transparent outline-none" />
                  </label>
                </div>
                <Card className="overflow-hidden">
                  <table className="w-full text-left text-[13px]">
                    <thead className="bg-[var(--app-muted)] text-[11px] text-[var(--app-greige)]">
                      <tr><th className="py-2.5 pl-3 font-medium">Producto</th><th className="hidden py-2.5 font-medium md:table-cell">Categoría</th><th className="hidden py-2.5 font-medium sm:table-cell">Precio</th><th className="py-2.5 font-medium">Estado</th><th className="py-2.5 pr-3 text-right font-medium"><span className="sr-only">Acciones</span></th></tr>
                    </thead>
                    <tbody>
                      {shownInv.map((c) => (
                        <tr key={c.id} className="border-t border-[var(--app-line)]">
                          <td className="py-2.5 pl-3">
                            <span className="flex items-center gap-2.5">
                              <span className="hidden sm:block"><Thumb car={c} /></span>
                              <span className="min-w-0 max-w-[120px] sm:max-w-none"><span className="flex items-center gap-1 truncate font-medium">{c.titulo}{c.destacado && <Star size={12} className="shrink-0 fill-[#F97316] text-[#F97316]" aria-label="Destacado" />}</span><span className="block text-[11px] text-[var(--app-greige)]">{c.marca} · {c.anio}<span className="sm:hidden"> · {cop(c.precio)}</span></span></span>
                            </span>
                          </td>
                          <td className="hidden py-2.5 text-[var(--app-gink)] md:table-cell">{c.cat}</td>
                          <td className="hidden py-2.5 font-semibold sm:table-cell">{cop(c.precio)}</td>
                          <td className="py-2.5">
                            <select value={c.estado} aria-label={`Estado de ${c.titulo}`}
                              onChange={(e) => { setVeh(c.id, { estado: e.target.value }); say(["VENDIDO", "INACTIVO"].includes(e.target.value) ? `${VEH[e.target.value].label}: ya no aparece en el catálogo` : `Estado: ${VEH[e.target.value].label}`); }}
                              className={`rounded-full border-0 px-2 py-1 text-[11px] font-medium ${VEH[c.estado].cls}`}>
                              {Object.entries(VEH).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
                            </select>
                          </td>
                          <td className="py-2.5 pr-3">
                            <span className="flex justify-end gap-1">
                              <button type="button" onClick={() => { setVeh(c.id, { destacado: !c.destacado }); say(c.destacado ? "Ya no está destacado" : "Destacado: sale primero en el catálogo"); }} aria-label={`${c.destacado ? "Quitar destacado a" : "Destacar"} ${c.titulo}`} className="hidden size-8 place-items-center rounded-lg text-[var(--app-greige)] hover:bg-[var(--app-muted)] sm:grid"><Star size={15} /></button>
                              <button type="button" onClick={() => setFicha({ id: c.id, from: "inventario" })} aria-label={`Ver ficha de ${c.titulo}`} className="grid size-8 place-items-center rounded-lg text-[var(--app-greige)] hover:bg-[var(--app-muted)]"><Eye size={15} /></button>
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {!shownInv.length && <p className="p-6 text-center text-[13px] text-[var(--app-greige)]">No hay vehículos con ese filtro.</p>}
                </Card>
              </>
            )}

            {view === "leads" && (
              <>
                <Title t="Leads (CRM)" s="Al avanzar un lead, el vehículo cambia solo: contactado → en negociación, en seguimiento → reservado, convertido → vendido." />
                <div className="mb-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
                  {[...LEAD_FLOW, "TODOS"].map((k) => (
                    <button key={k} type="button" onClick={() => setFiltro(k)} aria-pressed={filtro === k}
                      className={`rounded-lg border px-3 py-1.5 text-left text-[12px] ${filtro === k ? "border-[#F97316] bg-[#F97316]/10" : "border-[var(--app-line)] bg-[var(--app-paper)]"}`}>
                      <span className="block truncate text-[var(--app-greige)]">{k === "TODOS" ? "Todos" : LEAD[k].label}</span>
                      <b className="text-[16px]">{k === "TODOS" ? leads.length : n(k)}</b>
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_1fr]">
                  <ul className="flex flex-col gap-2">
                    {leadsVista.map((l) => {
                      const c = car(l.carId);
                      return (
                        <li key={l.id}>
                          <button type="button" onClick={() => setOpenLead(l.id)} aria-pressed={openLead === l.id}
                            className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left ${openLead === l.id ? "border-[#F97316] bg-[#F97316]/[0.06]" : "border-[var(--app-line)] bg-[var(--app-paper)]"}`}>
                            <Thumb car={c} size={34} />
                            <span className="min-w-0 flex-1"><b className="block truncate text-[13.5px] font-semibold">{l.nombre}</b><span className="block truncate text-[11.5px] text-[var(--app-greige)]">{c.titulo} · {l.t}</span></span>
                            <Badge map={LEAD} k={l.estado} />
                          </button>
                        </li>
                      );
                    })}
                    {!leadsVista.length && <p className="py-10 text-center text-[13px] text-[var(--app-greige)]">No hay leads con ese estado.</p>}
                  </ul>
                  {lead && (() => {
                    const c = car(lead.carId);
                    const step = LEAD_FLOW.indexOf(lead.estado);
                    return (
                      <Card className="p-4">
                        <div className="flex items-start justify-between gap-2">
                          <div><p className="text-[15px] font-semibold">{lead.nombre}</p><p className="mt-0.5 flex items-center gap-1 text-[12px] text-[var(--app-greige)]"><Phone size={12} /> {lead.tel} · Origen: {lead.origen}</p></div>
                          <Btn tone="wa" onClick={() => say("En Revvo esto abre el chat de WhatsApp con el cliente y un saludo listo")} label={`Escribir a ${lead.nombre} por WhatsApp`}><MessageCircle size={14} /> WhatsApp</Btn>
                        </div>
                        <ol className="mt-4 grid grid-cols-4 gap-1" aria-label="Avance del lead">
                          {LEAD_FLOW.map((k, i) => (
                            <li key={k} className="min-w-0"><span className={`block h-1.5 rounded-full ${lead.estado === "DESCARTADO" ? "bg-[var(--app-line)]" : i <= step ? "bg-[#F97316]" : "bg-[var(--app-line)]"}`} /><span className="mt-1 block truncate text-[10.5px] text-[var(--app-greige)]">{LEAD[k].label}</span></li>
                          ))}
                        </ol>
                        <p className="mt-4 rounded-lg bg-[var(--app-muted)] p-2.5 text-[12.5px]">“{lead.msg}”</p>
                        <div className="mt-3 flex items-center gap-3 rounded-lg border border-[var(--app-line)] p-2.5">
                          <Thumb car={c} size={40} />
                          <span className="min-w-0 flex-1 text-[12.5px] leading-tight"><b className="block truncate font-medium">{c.titulo}</b>{cop(c.precio)}</span>
                          <Badge map={VEH} k={c.estado} />
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          <label className="text-[11px] text-[var(--app-greige)]">Estado del lead
                            <Select label={`Estado del lead de ${lead.nombre}`} value={lead.estado} onChange={(v) => setLeadEstado(lead, v)} className="mt-1 w-full text-[var(--app-ink)]">{Object.entries(LEAD).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}</Select>
                          </label>
                          <label className="text-[11px] text-[var(--app-greige)]">Asesor asignado
                            <Select label="Asesor asignado" value={lead.asesor} onChange={(v) => { patchLead(lead.id, { asesor: v }); say(v ? `Asignado a ${v}` : "Sin asesor asignado"); }} className="mt-1 w-full text-[var(--app-ink)]"><option value="">Sin asignar</option>{ASESORES.map((a) => <option key={a.name}>{a.name}</option>)}</Select>
                          </label>
                        </div>
                      </Card>
                    );
                  })()}
                </div>
              </>
            )}

            {view === "catalogo" && (
              <>
                <Title t="Catálogo público" s="Lo que ve tu cliente cuando le compartes el link." />
                <Card className="mb-3 flex flex-wrap items-center gap-3 p-3">
                  <span className="grid size-11 place-items-center rounded-full bg-[#F97316]/15 text-[13px] font-bold text-[#EA580C]">AG</span>
                  <span className="min-w-0 flex-1 text-[13px] leading-tight"><b>Andrés Gómez</b> <span className="text-[var(--app-greige)]">· Asesor comercial</span><span className="mt-0.5 block text-[12px] text-[var(--app-greige)]">«Te ayudo a encontrar tu próximo carro» · 6 años de experiencia · <Star size={11} className="inline fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" /> 4,9</span></span>
                  <Btn tone="wa" onClick={() => say("Abre WhatsApp con el asesor y un saludo listo")}><MessageCircle size={14} /> WhatsApp</Btn>
                </Card>
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <Select label="Marca" value={marca} onChange={setMarca}><option value="">Todas las marcas</option>{marcas.map((m) => <option key={m}>{m}</option>)}</Select>
                  <Select label="Tipo" value={cat} onChange={setCat}><option value="">Carros y motos</option><option value="Carro">Carros</option><option value="Moto">Motos</option></Select>
                  <Select label="Transmisión" value={trans} onChange={setTrans}><option value="">Cualquier transmisión</option>{["Automática", "Manual", "CVT"].map((t) => <option key={t}>{t}</option>)}</Select>
                  <Select label="Ordenar" value={orden} onChange={setOrden}><option value="">Destacados primero</option><option value="asc">Precio: menor a mayor</option><option value="desc">Precio: mayor a menor</option></Select>
                  <span className="ml-auto flex overflow-hidden rounded-full border border-[var(--app-line)] text-[11px]">
                    {["COP", "USD"].map((m) => <button key={m} type="button" onClick={() => setMoneda(m)} aria-pressed={moneda === m} className={`px-2.5 py-1 ${moneda === m ? "bg-[var(--app-ink)] text-[var(--app-paper)]" : "text-[var(--app-greige)]"}`}>{m}</button>)}
                  </span>
                </div>
                {chips.length > 0 && (
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {chips.map(([k, v, clear]) => <button key={k} type="button" onClick={clear} className="inline-flex items-center gap-1 rounded-full bg-[#F97316]/10 px-2.5 py-0.5 text-[11.5px] text-[#EA580C]">{k}: {v} <X size={12} aria-label={`Quitar filtro ${k}`} /></button>)}
                  </div>
                )}
                <p className="mb-3 text-[12px] text-[var(--app-greige)]">{enCatalogo.length} {enCatalogo.length === 1 ? "vehículo" : "vehículos"}</p>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {enCatalogo.map((c) => {
                    const Icon = c.cat === "Moto" ? Bike : CarFront;
                    return (
                      <li key={c.id}>
                        <Card className="overflow-hidden">
                          <div className="relative grid aspect-[16/9] place-items-center" style={{ background: `linear-gradient(135deg, ${c.tono}, ${c.tono}99)` }}>
                            <Icon size={46} className="text-white/85" aria-hidden="true" />
                            {c.destacado && <span className="absolute left-2 top-2 rounded-md bg-[#F97316] px-2 py-0.5 text-[11px] font-medium text-white">Destacado</span>}
                            {c.estado !== "DISPONIBLE" && <span className="absolute bottom-2 left-2 rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white">{VEH[c.estado].label}</span>}
                            <button type="button" onClick={() => share(c)} aria-label={`Compartir ${c.titulo}`} className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-white/90 text-[#18181b]"><Share2 size={14} /></button>
                          </div>
                          <div className="p-3">
                            <p className="text-[14px] font-semibold leading-tight">{c.titulo}</p>
                            <p className="mt-1 text-[11px] text-[var(--app-greige)]">{c.anio} · {c.km.toLocaleString("es-CO")} km · {c.trans}</p>
                            <p className="mt-2 text-[16px] font-bold tracking-tight">{precio(c.precio)}</p>
                            <button type="button" onClick={() => { setFicha({ id: c.id, from: "catalogo" }); setForm({ nombre: "", tel: "" }); }} className="mt-3 h-9 w-full rounded-lg bg-[var(--app-ink)] text-[13px] font-medium text-[var(--app-paper)]">Ver detalles</button>
                          </div>
                        </Card>
                      </li>
                    );
                  })}
                </ul>
                {!enCatalogo.length && <p className="py-10 text-center text-[13px] text-[var(--app-greige)]">No hay vehículos con esos filtros.</p>}
              </>
            )}

            {view === "entregas" && (
              <>
                <Title t="Reseñas y entregas" s="La prueba de confianza que más pesa. Tú decides qué se ve en el catálogo." />
                <Label>Entregas</Label>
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
                <div className="mt-5"><Label>Reseñas</Label></div>
                <Card className="divide-y divide-[var(--app-line)]">
                  {resenas.map((r) => (
                    <div key={r.id} className="flex flex-wrap items-start gap-3 p-3">
                      <span className="min-w-0 flex-1 text-[12.5px]">
                        <span className="flex items-center gap-2"><b className="font-medium">{r.nombre}</b><span className="flex" aria-label={`${r.stars} de 5 estrellas`}>{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={12} className={i <= r.stars ? "fill-[#F59E0B] text-[#F59E0B]" : "text-[var(--app-line)]"} aria-hidden="true" />)}</span></span>
                        <span className="mt-0.5 block text-[var(--app-gink)]">“{r.texto}”</span>
                      </span>
                      <button type="button" onClick={() => setResenas((rs) => rs.map((x) => (x.id === r.id ? { ...x, visible: !x.visible } : x)))} aria-pressed={r.visible}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${r.visible ? "bg-[#dcfce7] text-[#166534]" : "bg-[#f3f4f6] text-[#374151]"}`}>
                        {r.visible && <Check size={12} />} {r.visible ? "Publicada" : "Oculta"}
                      </button>
                    </div>
                  ))}
                </Card>
              </>
            )}

            {view === "equipo" && (
              <>
                <Title t="Sedes y usuarios" s="Cada vehículo pertenece a una sede y cada persona entra con su rol.">
                  <Btn tone="ghost" onClick={() => say("En Revvo esto descarga un .zip con toda tu información y las fotos")}><Download size={14} /> Copia de seguridad</Btn>
                </Title>
                <div className="grid gap-3 sm:grid-cols-2">
                  {["Sede Norte", "Sede Sur"].map((s) => {
                    const mine = cars.filter((c) => c.sede === s);
                    return (
                      <Card key={s} className="p-4">
                        <p className="text-[14px] font-semibold">{s}</p>
                        <p className="mt-1 text-[12px] text-[var(--app-greige)]">{mine.filter((c) => c.estado === "DISPONIBLE").length} disponibles · {mine.length} en total</p>
                        <p className="mt-3 text-[18px] font-bold">{cop(mine.filter((c) => c.estado === "DISPONIBLE").reduce((a, c) => a + c.precio, 0))}</p>
                        <p className="text-[11px] text-[var(--app-greige)]">valor disponible</p>
                      </Card>
                    );
                  })}
                </div>
                <Card className="mt-3 divide-y divide-[var(--app-line)]">
                  {[["Valentina Ortiz", "Administradora", "Todas las sedes", "#7E22CE"], ...ASESORES.map((a) => [a.name, "Asesor comercial", a.sede, a.color])].map(([nm, r, s, col]) => (
                    <div key={nm} className="flex items-center gap-3 p-3 text-[13px]">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full text-[11px] font-semibold text-white" style={{ background: col }} aria-hidden="true">{initials(nm)}</span>
                      <span className="min-w-0 flex-1"><b className="block font-medium">{nm}</b><span className="text-[11.5px] text-[var(--app-greige)]">{s}</span></span>
                      <span className="rounded-full bg-[var(--app-muted)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--app-gink)]">{r}</span>
                    </div>
                  ))}
                </Card>
              </>
            )}
          </div>

          {/* Ficha del vehículo, con su link propio y el formulario «Me interesa» del catálogo */}
          {ficha && (() => {
            const c = car(ficha.id);
            const Icon = c.cat === "Moto" ? Bike : CarFront;
            return (
              <div className="absolute inset-0 z-20 flex items-start justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-[2px] md:items-center" onClick={() => setFicha(null)}>
                <div role="dialog" aria-modal="true" aria-label={`Ficha de ${c.titulo}`} onClick={(e) => e.stopPropagation()} className="w-full max-w-[560px] overflow-hidden rounded-2xl bg-[var(--app-paper)] shadow-2xl">
                  <div className="relative grid aspect-[16/7] place-items-center" style={{ background: `linear-gradient(135deg, ${c.tono}, ${c.tono}99)` }}>
                    <Icon size={64} className="text-white/85" aria-hidden="true" />
                    <button type="button" onClick={() => setFicha(null)} aria-label="Cerrar ficha" className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-white/90 text-[#18181b]"><X size={16} /></button>
                    <span className="absolute bottom-3 left-3"><Badge map={VEH} k={c.estado} /></span>
                  </div>
                  <div className="p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div><p className="text-[18px] font-bold">{c.titulo}</p><p className="text-[12px] text-[var(--app-greige)]">{c.sede}</p></div>
                      <p className="text-[20px] font-bold">{precio(c.precio)}</p>
                    </div>
                    <dl className="mt-4 grid grid-cols-3 gap-2 text-[12px]">
                      {[["Año", c.anio], ["Kilometraje", `${c.km.toLocaleString("es-CO")} km`], ["Transmisión", c.trans], ["Combustible", c.comb], ["Color", c.color], ["Marca", c.marca]].map(([k, v]) => (
                        <div key={k} className="rounded-lg bg-[var(--app-muted)] p-2"><dt className="text-[var(--app-greige)]">{k}</dt><dd className="font-medium">{v}</dd></div>
                      ))}
                    </dl>
                    {ficha.from === "catalogo" ? (
                      <form className="mt-4 rounded-xl border border-[var(--app-line)] p-3" onSubmit={(e) => { e.preventDefault(); interesa(c, form.nombre.trim(), form.tel.trim()); setFicha(null); }}>
                        <p className="text-[13px] font-semibold">¿Te interesa? Te contactamos</p>
                        <div className="mt-2 grid gap-2 sm:grid-cols-2">
                          <input value={form.nombre} onChange={(e) => setForm((f) => ({ ...f, nombre: e.target.value }))} placeholder="Nombre completo" aria-label="Nombre completo" className="h-9 rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] px-2.5 text-[12.5px]" />
                          <input value={form.tel} onChange={(e) => setForm((f) => ({ ...f, tel: e.target.value }))} placeholder="Teléfono" aria-label="Teléfono" inputMode="tel" className="h-9 rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] px-2.5 text-[12.5px]" />
                        </div>
                        <div className="mt-2 flex flex-wrap gap-2">
                          <Btn type="submit" tone="orange">Enviar solicitud</Btn>
                          <Btn tone="ghost" onClick={() => share(c)}><Share2 size={14} /> Compartir</Btn>
                        </div>
                        <p className="mt-2 text-[11px] text-[var(--app-greige)]">Escribe tu nombre para verte llegar a Leads (CRM). Es solo la demo: no se envía a nadie.</p>
                      </form>
                    ) : (
                      <div className="mt-4 flex flex-wrap gap-2">
                        <Btn tone="ghost" onClick={() => share(c)}><Share2 size={14} /> Copiar link del vehículo</Btn>
                        <Btn tone="ghost" onClick={() => say("En Revvo aquí editas datos y fotos del vehículo")}>Editar</Btn>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}

          {toast && (
            <div role="status" className="pointer-events-none absolute left-1/2 top-14 z-30 max-w-[92%] -translate-x-1/2 rounded-full bg-[var(--app-ink)] px-4 py-2 text-center text-[13px] text-[var(--app-paper)] shadow-lg">
              {toast}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
