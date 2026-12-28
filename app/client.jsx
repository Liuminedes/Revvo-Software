"use client";
import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { NAV, FOOTER } from "./content";
import { DEMO_URL } from "./config";

/* reducedMotion="user" apaga los fade/translate de Reveal si el sistema pide menos movimiento. */
export function MotionRoot({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* Marca de Revvo (marca-revvo/svg): velocímetro con el satélite de la familia Orbix. El borde del satélite usa el fondo actual. */
export function RevvoMark({ size = 26 }) {
  return (
    <svg viewBox="0 0 120 120" width={size} height={size} aria-hidden="true">
      <path d="M33.1 86.9 A38 38 0 1 1 86.9 86.9" fill="none" stroke="#F97316" strokeWidth="9" strokeLinecap="round" />
      <line x1="60" y1="60" x2="79" y2="41" stroke="#FDBA74" strokeWidth="8" strokeLinecap="round" />
      <circle cx="60" cy="60" r="10" fill="#FDBA74" />
      <circle cx="86.9" cy="86.9" r="9" fill="#00D4FF" stroke="var(--bg)" strokeWidth="4" />
    </svg>
  );
}

export function RevvoLogo({ size = 28 }) {
  return (
    <span className="flex items-center gap-2" aria-label="Revvo">
      <RevvoMark size={size} />
      <span className="text-[21px] font-semibold leading-none tracking-[-0.015em]" aria-hidden="true">revvo</span>
    </span>
  );
}

/* El tema vive en la clase .dark de <html> (la pone el script del layout antes de pintar). */
function subscribeTheme(cb) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => obs.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");

function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false);
  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("revvo-theme", next ? "dark" : "light");
    } catch {}
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
      title={dark ? "Modo claro" : "Modo oscuro"}
      className="inline-flex size-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-fg/[0.06] hover:text-fg"
    >
      {dark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}

export function SiteNav({ links = NAV.links, href = "#agendar" }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-[var(--nav)] backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-8" aria-label="Principal">
        <Link href="/" className="flex items-center gap-2.5 text-fg">
          <RevvoLogo />
          <span className="hidden min-[400px]:inline text-[12px] text-muted">{FOOTER.by}</span>
        </Link>
        <ul className="hidden md:flex items-center gap-8 text-[14px] text-muted">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="transition-colors hover:text-fg">{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <a
            href={href}
            {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            className="ml-1 hidden sm:inline-flex h-9 items-center rounded-full bg-[#5B52F0] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#4C43E0]"
          >
            {NAV.cta}
          </a>
          <button
            type="button"
            className="md:hidden inline-flex size-10 items-center justify-center rounded-full text-fg hover:bg-fg/[0.06]"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="site-menu" className="md:hidden border-t border-line bg-bg px-5 pb-6 pt-2">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-[17px] text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={href}
            onClick={() => setOpen(false)}
            {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            className="mt-3 flex h-12 items-center justify-center rounded-full bg-[#5B52F0] text-[16px] font-medium text-white"
          >
            {NAV.cta}
          </a>
        </div>
      )}
    </header>
  );
}

function WhatsAppIcon({ size = 26 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.47 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.29A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.94L.06 24l6.31-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.41" />
    </svg>
  );
}

export function WhatsAppFab({ href = DEMO_URL }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={FOOTER.whatsappAria}
      className="md:hidden fixed bottom-5 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-[#07070C] shadow-[0_8px_30px_rgba(0,0,0,0.3)]"
    >
      <WhatsAppIcon />
    </a>
  );
}
