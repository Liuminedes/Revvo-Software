"use client";
// Demo interactiva con datos de prueba: catálogo público, inventario e interesados conectados entre sí.
import { useState } from "react";
import { Bike, CarFront, Check, MessageCircle, Share2 } from "lucide-react";
import { DEMO } from "./content";

const SEED = [
  { id: 1, titulo: "Mazda CX-30 Touring", marca: "Mazda", anio: 2022, km: 28500, precio: 98900000, tipo: "Carro", estado: "Disponible", destacado: true, tono: "#64748b" },
  { id: 2, titulo: "Renault Duster Intens", marca: "Renault", anio: 2021, km: 41200, precio: 72500000, tipo: "Carro", estado: "Disponible", tono: "#b45309" },
  { id: 3, titulo: "Kia Picanto Vibrant", marca: "Kia", anio: 2023, km: 12800, precio: 56900000, tipo: "Carro", estado: "Reservado", tono: "#be123c" },
  { id: 4, titulo: "Yamaha NMAX 155", marca: "Yamaha", anio: 2024, km: 3100, precio: 14900000, tipo: "Moto", estado: "Disponible", tono: "#1d4ed8" },
  { id: 5, titulo: "Chevrolet Onix LTZ", marca: "Chevrolet", anio: 2022, km: 35600, precio: 61500000, tipo: "Carro", estado: "Disponible", tono: "#0f766e" },
  { id: 6, titulo: "Bajaj Pulsar NS 200", marca: "Bajaj", anio: 2023, km: 8900, precio: 11200000, tipo: "Moto", estado: "Disponible", tono: "#7c3aed" },
];
const NAMES = ["Camila Rojas", "Andrés Gómez", "Valentina Ruiz", "Julián Torres", "Daniela Mejía", "Santiago López"];
const ESTADOS = ["Disponible", "Reservado", "Vendido"];
const money = (n) => `$${n.toLocaleString("es-CO")}`;
const TONE = { Disponible: "text-[var(--app-ok)]", Reservado: "text-[var(--app-warn)]", Vendido: "text-[var(--app-danger)]" };

export default function Demo() {
  const [tab, setTab] = useState("catalogo");
  const [cars, setCars] = useState(SEED);
  const [leads, setLeads] = useState([{ id: 0, nombre: "Laura Castaño", carId: 2, estado: "Contactado" }]);
  const [tipo, setTipo] = useState("Todos");
  const [toast, setToast] = useState("");

  const say = (msg) => { setToast(msg); setTimeout(() => setToast(""), 2200); };
  const setEstado = (id, estado) => setCars((cs) => cs.map((c) => (c.id === id ? { ...c, estado } : c)));
  const interesa = (car) => {
    const nombre = NAMES[leads.length % NAMES.length];
    setLeads((ls) => [{ id: Date.now(), nombre, carId: car.id, estado: "Nuevo" }, ...ls]);
    say(`${nombre} quedó en Interesados`);
  };
  const visibles = cars.filter((c) => c.estado !== "Vendido" && (tipo === "Todos" || c.tipo === tipo));
  const nuevos = leads.filter((l) => l.estado === "Nuevo").length;

  const TABS = [
    { id: "catalogo", label: "Catálogo público" },
    { id: "inventario", label: "Inventario" },
    { id: "interesados", label: `Interesados${nuevos ? ` · ${nuevos}` : ""}` },
  ];

  return (
    <div className="relative overflow-hidden rounded-[20px] md:rounded-[24px] border border-line bg-[var(--app-bg)] text-[var(--app-ink)] shadow-[var(--shadow)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--app-line)] bg-[var(--app-paper)] px-4 py-3">
        <div role="tablist" aria-label="Módulos de Revvo" className="flex gap-1 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
              className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${tab === t.id ? "bg-[#F97316] text-white" : "text-[var(--app-greige)] hover:bg-[var(--app-muted)]"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <span className="rounded-full bg-[var(--app-muted)] px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--app-greige)]">{DEMO.badge}</span>
      </div>

      <div className="min-h-[460px] p-4 md:p-6">
        {tab === "catalogo" && (
          <>
            <div className="mb-4 flex gap-2">
              {["Todos", "Carro", "Moto"].map((t) => (
                <button key={t} type="button" onClick={() => setTipo(t)} aria-pressed={tipo === t}
                  className={`rounded-full border px-3 py-1 text-[13px] ${tipo === t ? "border-[#F97316] text-[#F97316]" : "border-[var(--app-line)] text-[var(--app-greige)]"}`}>
                  {t === "Todos" ? "Todos" : `${t}s`}
                </button>
              ))}
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {visibles.map((c) => {
                const Icon = c.tipo === "Moto" ? Bike : CarFront;
                return (
                  <li key={c.id} className="overflow-hidden rounded-xl border border-[var(--app-line)] bg-[var(--app-paper)]">
                    <div className="relative grid aspect-[16/9] place-items-center" style={{ background: `linear-gradient(135deg, ${c.tono}, ${c.tono}99)` }}>
                      <Icon size={54} className="text-white/85" aria-hidden="true" />
                      {c.destacado && <span className="absolute right-2 top-2 rounded-md bg-[#F97316] px-2 py-0.5 text-[11px] font-medium text-white">Destacado</span>}
                      {c.estado === "Reservado" && <span className="absolute left-2 top-2 rounded-md bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white">Reservado</span>}
                    </div>
                    <div className="p-3">
                      <p className="text-[15px] font-semibold leading-tight">{c.titulo}</p>
                      <p className="mt-1 text-[12px] text-[var(--app-greige)]">{c.anio} · {c.km.toLocaleString("es-CO")} km · {c.marca}</p>
                      <p className="mt-2 text-[17px] font-bold tracking-tight">{money(c.precio)}</p>
                      <div className="mt-3 flex gap-2">
                        <button type="button" onClick={() => say("Link del vehículo copiado para WhatsApp")} aria-label={`Compartir ${c.titulo}`}
                          className="grid size-9 shrink-0 place-items-center rounded-lg border border-[var(--app-line)] text-[var(--app-gink)] hover:bg-[var(--app-muted)]">
                          <Share2 size={15} />
                        </button>
                        <button type="button" onClick={() => interesa(c)} className="h-9 flex-1 rounded-lg bg-[var(--app-ink)] text-[13px] font-medium text-[var(--app-paper)] hover:opacity-90">
                          Me interesa
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            {!visibles.length && <p className="py-16 text-center text-[14px] text-[var(--app-greige)]">No hay vehículos disponibles con este filtro.</p>}
          </>
        )}

        {tab === "inventario" && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[14px]">
              <thead className="text-[12px] uppercase tracking-[0.06em] text-[var(--app-greige)]">
                <tr><th className="pb-3 font-medium">Vehículo</th><th className="hidden pb-3 font-medium sm:table-cell">Tipo</th><th className="hidden pb-3 font-medium sm:table-cell">Precio</th><th className="pb-3 font-medium">Estado</th></tr>
              </thead>
              <tbody>
                {cars.map((c) => (
                  <tr key={c.id} className="border-t border-[var(--app-line)]">
                    <td className="py-3 font-medium">{c.titulo}<span className="block text-[12px] font-normal text-[var(--app-greige)]">{c.anio} · {c.km.toLocaleString("es-CO")} km<span className="sm:hidden"> · {money(c.precio)}</span></span></td>
                    <td className="hidden py-3 text-[var(--app-gink)] sm:table-cell">{c.tipo}</td>
                    <td className="hidden py-3 sm:table-cell">{money(c.precio)}</td>
                    <td className="py-3 pl-2">
                      <select value={c.estado} onChange={(e) => { setEstado(c.id, e.target.value); say(e.target.value === "Vendido" ? "Vendido: ya no aparece en el catálogo" : `Estado: ${e.target.value}`); }}
                        aria-label={`Estado de ${c.titulo}`}
                        className={`rounded-lg border border-[var(--app-line)] bg-[var(--app-paper)] px-2 py-1.5 text-[13px] font-medium ${TONE[c.estado]}`}>
                        {ESTADOS.map((e) => <option key={e}>{e}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "interesados" && (
          <ul className="flex flex-col gap-2">
            {leads.map((l) => {
              const car = cars.find((c) => c.id === l.carId);
              return (
                <li key={l.id} className="flex flex-wrap items-center gap-3 rounded-xl border border-[var(--app-line)] bg-[var(--app-paper)] p-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#F97316]/15 text-[13px] font-semibold text-[#F97316]">{l.nombre.split(" ").map((w) => w[0]).join("")}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-semibold">{l.nombre}</p>
                    <p className="truncate text-[12px] text-[var(--app-greige)]">{car.titulo} · <span className={TONE[car.estado]}>{car.estado}</span> · Catálogo web</p>
                  </div>
                  <button type="button" onClick={() => setLeads((ls) => ls.map((x) => (x.id === l.id ? { ...x, estado: x.estado === "Nuevo" ? "Contactado" : "Nuevo" } : x)))}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-medium ${l.estado === "Nuevo" ? "bg-[#F97316]/15 text-[#F97316]" : "bg-[var(--app-muted)] text-[var(--app-ok)]"}`}>
                    {l.estado === "Contactado" && <Check size={13} />} {l.estado}
                  </button>
                  <button type="button" onClick={() => say("En Revvo esto abre el chat de WhatsApp del cliente")} aria-label={`Escribir a ${l.nombre} por WhatsApp`}
                    className="grid size-9 place-items-center rounded-full bg-[#25D366] text-white">
                    <MessageCircle size={16} />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <p className="border-t border-[var(--app-line)] px-4 py-2.5 text-[12px] text-[var(--app-greige)]">{DEMO.note}</p>
      {toast && (
        <div role="status" className="pointer-events-none absolute top-[62px] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--app-ink)] px-4 py-2 text-[13px] text-[var(--app-paper)] shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
